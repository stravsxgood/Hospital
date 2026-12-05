<?php

namespace Tests\Feature;

use App\Models\Appointment;
use App\Models\Doctor;
use App\Models\DoctorSchedule;
use App\Models\MedicalRecord;
use App\Models\MedicalRecordAuditLog;
use App\Models\Medicine;
use App\Models\Patient;
use App\Models\Poli;
use App\Models\Room;
use App\Models\Specialization;
use App\Models\User;
use App\Services\AuditLogService;
use App\Services\ClinicalSafetyService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

/**
 * Memastikan perbaikan N+1 query tetap terjaga: jumlah query tidak boleh ikut naik
 * ketika jumlah poli/jadwal/rekam medis bertambah.
 */
class QueryPerformanceTest extends TestCase
{
    use RefreshDatabase;

    private int $sequence = 0;

    public function test_display_live_data_query_count_does_not_grow_with_schedules(): void
    {
        $this->createScheduleWithQueue();
        $queriesWithOneSchedule = $this->countQueries(fn () => $this->getJson('/display/live-data')->assertOk());

        $this->createScheduleWithQueue();
        $this->createScheduleWithQueue();
        $this->createScheduleWithQueue();
        $queriesWithFourSchedules = $this->countQueries(fn () => $this->getJson('/display/live-data')->assertOk());

        $this->assertSame($queriesWithOneSchedule, $queriesWithFourSchedules);
    }

    public function test_display_live_data_returns_current_next_and_waiting_per_schedule(): void
    {
        $schedule = $this->createScheduleWithQueue();

        $response = $this->getJson('/display/live-data')->assertOk();

        $clinic = collect($response->json('clinics'))->firstWhere('schedule_id', $schedule->doctor_schedule_id);

        $this->assertNotNull($clinic);
        $this->assertSame('Q'.$schedule->doctor_schedule_id.'-001', $clinic['current_calling']);
        $this->assertSame('Q'.$schedule->doctor_schedule_id.'-002', $clinic['next_calling']);
        $this->assertSame(2, $clinic['waiting_count']);
        $this->assertNotNull($clinic['patient_name']);
    }

    public function test_clinical_safety_loads_medicine_ids_in_a_single_query(): void
    {
        $medicineIds = collect(range(1, 5))->map(fn (int $i) => Medicine::create([
            'code_medicine' => "MED-{$i}",
            'name_medicine' => "Obat Uji {$i}",
            'type' => 'Tablet',
            'unit' => 'tablet',
            'price' => 1000,
            'stock' => 100,
        ])->medicine_id)->all();

        $service = app(ClinicalSafetyService::class);

        $queries = $this->countQueries(fn () => $service->evaluatePrescriptionSafety(null, $medicineIds));

        $this->assertSame(1, $queries);
    }

    public function test_audit_log_access_many_inserts_one_row_per_record(): void
    {
        $schedule = $this->createScheduleWithQueue();
        $patient = Patient::firstOrFail();
        $doctor = Doctor::findOrFail($schedule->doctor_id);

        $recordIds = collect(range(1, 3))->map(fn () => MedicalRecord::create([
            'patient_id' => $patient->patient_id,
            'doctor_id' => $doctor->doctor_id,
            'subjective' => 'Keluhan',
            'objective' => ['systolic' => 120],
            'assessment' => 'Diagnosis',
            'plan' => 'Rencana',
        ])->medical_record_id)->all();

        $user = User::factory()->create();
        $this->actingAs($user);

        $queries = $this->countQueries(fn () => AuditLogService::logAccessMany($recordIds, 'view', ['screen' => 'test']));

        $this->assertSame(1, $queries);
        $this->assertSame(3, MedicalRecordAuditLog::where('action', 'view')->where('user_id', $user->id)->count());
        $this->assertSame(['screen' => 'test'], MedicalRecordAuditLog::first()->payload_diff);
    }

    public function test_user_role_accessor_uses_eager_loaded_roles(): void
    {
        User::factory()->count(3)->create(['role' => 'patient']);

        $users = User::with(['roles', 'doctor', 'nurse', 'patient'])->get();

        $queries = $this->countQueries(fn () => $users->each(fn (User $user) => $user->role));

        $this->assertSame(0, $queries);
    }

    /**
     * Buat 1 jadwal aktif dengan 1 pasien in_progress dan 2 pasien menunggu.
     */
    private function createScheduleWithQueue(): DoctorSchedule
    {
        $n = ++$this->sequence;

        $specialization = Specialization::create([
            'code_specialization' => "SPEC-{$n}",
            'name_specialization' => "Spesialis {$n}",
            'description' => 'Uji',
        ]);

        $poli = Poli::create([
            'kode_poli' => "POLI-{$n}",
            'name_poli' => "Poli {$n}",
            'location' => 'Lantai 1',
            'status' => 'Aktif',
        ]);

        $room = Room::create([
            'code_room' => "RM-{$n}",
            'name_room' => "Ruang {$n}",
            'type_room' => 'Pemeriksaan',
            'capacity' => 1,
            'floor' => 1,
        ]);

        $doctorUser = User::factory()->create(['role' => 'doctor']);

        $doctor = Doctor::create([
            'user_id' => $doctorUser->id,
            'specialization_id' => $specialization->specialization_id,
            'name' => "dr. Uji {$n}",
            'sip_number' => "SIP-{$n}",
            'gender' => 'Perempuan',
            'number_phone' => '0812000000'.$n,
            'email' => "dokter{$n}@hospital.test",
            'alamat' => 'Jl. Uji',
            'join_date' => now()->toDateString(),
            'status' => 'aktif',
        ]);

        $schedule = DoctorSchedule::create([
            'doctor_id' => $doctor->doctor_id,
            'poli_id' => $poli->poli_id,
            'room_id' => $room->room_id,
            'day' => 'Senin',
            'start_time' => '08:00',
            'end_time' => '12:00',
            'quota_day' => 30,
            'status' => 'Aktif',
        ]);

        foreach (['in_progress', 'pending', 'confirmed'] as $index => $status) {
            $patientUser = User::factory()->create(['role' => 'patient']);

            $patient = Patient::create([
                'user_id' => $patientUser->id,
                'resident_n' => sprintf('32010000%04d%04d', $n, $index),
                'name' => "Pasien {$n}-{$index}",
                'gender' => 'Laki-laki',
                'birthday_date' => '1995-05-15',
                'address' => 'Jl. Sehat',
                'number_phone' => '0813000000'.$n.$index,
                'registration_date' => now()->toDateString(),
                'status' => 'active',
            ]);

            Appointment::create([
                'doctor_schedule_id' => $schedule->doctor_schedule_id,
                'patient_id' => $patient->patient_id,
                'appointment_date' => now()->toDateString(),
                'queue_number' => sprintf('Q%d-%03d', $schedule->doctor_schedule_id, $index + 1),
                'complaint' => 'Uji',
                'status' => $status,
            ]);
        }

        return $schedule;
    }

    private function countQueries(callable $callback): int
    {
        DB::flushQueryLog();
        DB::enableQueryLog();

        $callback();

        $count = count(DB::getQueryLog());
        DB::disableQueryLog();

        return $count;
    }
}
