<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Menambahkan index untuk kolom foreign key dan filter yang paling sering dipakai.
 *
 * PostgreSQL tidak otomatis membuat index untuk foreign key, sehingga eager loading
 * (WHERE ... IN (...)) seperti appointment -> medicalRecord -> prescription dan
 * filter dashboard/antrean harian akan full table scan ketika data sudah ribuan baris.
 * Setiap index dicek terlebih dahulu agar migration aman dijalankan ulang.
 */
return new class extends Migration
{
    /**
     * Daftar index: tabel => [nama index => kolom].
     *
     * @var array<string, array<string, list<string>>>
     */
    private array $indexes = [
        'appointments' => [
            'idx_appointments_date_status' => ['appointment_date', 'status'],
            'idx_appointments_schedule_status' => ['doctor_schedule_id', 'status'],
        ],
        'doctor_schedule' => [
            'idx_doctor_schedule_status_day' => ['status', 'day'],
            'idx_doctor_schedule_doctor_id' => ['doctor_id'],
            'idx_doctor_schedule_poli_id' => ['poli_id'],
            'idx_doctor_schedule_room_id' => ['room_id'],
        ],
        'medical_record' => [
            'idx_medical_record_reservation_id' => ['reservation_id'],
        ],
        'prescription' => [
            'idx_prescription_medical_record_id' => ['medical_record_id'],
        ],
        'prescription_item' => [
            'idx_prescription_item_medicine_id' => ['medicine_id'],
        ],
        'billing' => [
            'idx_billing_status_paid_at' => ['status', 'paid_at'],
        ],
        'clinical_logbook' => [
            'idx_clinical_logbook_patient_id' => ['patient_id'],
            'idx_clinical_logbook_medical_record_id' => ['medical_record_id'],
        ],
    ];

    /**
     * Run the migrations.
     */
    public function up(): void
    {
        foreach ($this->indexes as $tableName => $tableIndexes) {
            if (! Schema::hasTable($tableName)) {
                continue;
            }

            foreach ($tableIndexes as $indexName => $columns) {
                if (! Schema::hasColumns($tableName, $columns) || Schema::hasIndex($tableName, $indexName)) {
                    continue;
                }

                Schema::table($tableName, function (Blueprint $table) use ($columns, $indexName) {
                    $table->index($columns, $indexName);
                });
            }
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        foreach ($this->indexes as $tableName => $tableIndexes) {
            if (! Schema::hasTable($tableName)) {
                continue;
            }

            foreach (array_keys($tableIndexes) as $indexName) {
                if (! Schema::hasIndex($tableName, $indexName)) {
                    continue;
                }

                Schema::table($tableName, function (Blueprint $table) use ($indexName) {
                    $table->dropIndex($indexName);
                });
            }
        }
    }
};
