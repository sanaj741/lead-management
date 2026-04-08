<?php

namespace App\Services;

use App\Enums\LeadStatus;
use App\Models\Lead;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class LeadService
{
    protected $model;

    public function __construct()
    {
        $this->model = new Lead();
    }

    public function paginateForUser(int $userId, array $filters): LengthAwarePaginator
    {
        return $this->model::query()
            ->where('user_id', $userId)
            ->when($filters['search'] ?? '', function ($builder, string $search) {
                $builder->where(function ($nested) use ($search) {
                    $nested->where('name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%");
                });
            })
            ->when($filters['status'] ?? '', fn ($builder, string $status) => $builder->where('status', $status))
            ->orderBy('created_at', ($filters['sort'] ?? 'desc') === 'asc' ? 'asc' : 'desc')
            ->paginate(10);
    }

    public function summaryForUser(int $userId): array
    {
        $summary = collect(LeadStatus::cases())
            ->mapWithKeys(function (LeadStatus $status) use ($userId) {
                return [
                    $status->value => $this->model::query()
                        ->where('user_id', $userId)
                        ->where('status', $status->value)
                        ->count(),
                ];
            })
            ->all();

        return [
            'total' => $this->model::query()->where('user_id', $userId)->count(),
            'by_status' => $summary,
        ];
    }

    public function createForUser(int $userId, array $data): Lead
    {
        $lead = new $this->model;
        $lead->user_id = $userId;
        $lead->name = $data['name'];
        $lead->email = $data['email'];
        $lead->phone = $data['phone'] ?? null;
        $lead->status = $data['status'];
        $lead->save();

        return $lead;
    }

    public function updateLead(Lead $lead, array $data): Lead
    {
        $lead->name = $data['name'];
        $lead->email = $data['email'];
        $lead->phone = $data['phone'] ?? null;
        $lead->status = $data['status'];
        $lead->update();

        return $lead->refresh();
    }

    public function deleteLead(Lead $lead): void
    {
        $lead->delete();
    }
}
