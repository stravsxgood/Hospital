<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\MedicalRecordAuditLog;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Request;

/**
 * Service AuditLogService
 *
 * Mengelola pencatatan riwayat akses dan mutasi Rekam Medis Pasien (EMR)
 * guna memenuhi standar Kepatuhan UU Perlindungan Data Pribadi (UU PDP No. 27/2022)
 * dan Peraturan Menteri Kesehatan tentang Rekam Medis Elektronik (Permenkes No. 24/2022).
 */
class AuditLogService
{
    /**
     * Catat aksi akses rekam medis secara immutable.
     *
     * @param  int  $medicalRecordId  ID Rekam Medis yang diakses/dimutasi
     * @param  string  $action  Jenis tindakan ('view', 'create', 'update', 'export_pdf', 'print')
     * @param  array|null  $payloadDiff  Perubahan data atau rincian aksi dalam format array/JSON
     * @param  int|null  $userId  ID User yang mengakses (opsional, default Auth::id())
     */
    public static function logAccess(
        int $medicalRecordId,
        string $action = 'view',
        ?array $payloadDiff = null,
        ?int $userId = null
    ): MedicalRecordAuditLog {
        $resolvedUserId = $userId ?? Auth::id();

        // Jika tidak ada user terautentikasi (misal via webhook/sistem background), gunakan ID 1 atau fallback
        if (! $resolvedUserId) {
            $resolvedUserId = 1;
        }

        return MedicalRecordAuditLog::create([
            'medical_record_id' => $medicalRecordId,
            'user_id' => $resolvedUserId,
            'action' => $action,
            'ip_address' => Request::ip(),
            'user_agent' => substr((string) Request::userAgent(), 0, 500),
            'payload_diff' => $payloadDiff,
            'created_at' => now(),
        ]);
    }

    /**
     * Catat aksi akses untuk banyak rekam medis sekaligus dengan satu query INSERT.
     *
     * Dipakai saat dokter membuka timeline riwayat pasien: sebelumnya setiap rekam medis
     * memicu satu INSERT terpisah (N query), kini cukup satu bulk insert.
     *
     * @param  array<int, int>  $medicalRecordIds  Daftar ID Rekam Medis yang diakses
     * @param  string  $action  Jenis tindakan ('view', 'create', 'update', 'export_pdf', 'print')
     * @param  array<string, mixed>|null  $payloadDiff  Rincian aksi yang sama untuk semua rekam medis
     * @param  int|null  $userId  ID User yang mengakses (opsional, default Auth::id())
     */
    public static function logAccessMany(
        array $medicalRecordIds,
        string $action = 'view',
        ?array $payloadDiff = null,
        ?int $userId = null
    ): void {
        if ($medicalRecordIds === []) {
            return;
        }

        $resolvedUserId = $userId ?? Auth::id();

        if (! $resolvedUserId) {
            $resolvedUserId = 1;
        }

        $ipAddress = Request::ip();
        $userAgent = substr((string) Request::userAgent(), 0, 500);
        $encodedPayload = $payloadDiff === null ? null : json_encode($payloadDiff);
        $createdAt = now();

        $rows = array_map(fn (int $medicalRecordId): array => [
            'medical_record_id' => $medicalRecordId,
            'user_id' => $resolvedUserId,
            'action' => $action,
            'ip_address' => $ipAddress,
            'user_agent' => $userAgent,
            'payload_diff' => $encodedPayload,
            'created_at' => $createdAt,
        ], array_values($medicalRecordIds));

        foreach (array_chunk($rows, 500) as $chunk) {
            MedicalRecordAuditLog::query()->insert($chunk);
        }
    }
}
