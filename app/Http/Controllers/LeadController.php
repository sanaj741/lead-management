<?php

namespace App\Http\Controllers;

use App\Enums\LeadStatus;
use App\Http\Requests\StoreLeadRequest;
use App\Http\Resources\LeadResource;
use App\Http\Requests\UpdateLeadRequest;
use App\Models\Lead;
use App\Services\LeadService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class LeadController extends Controller
{
    public function __construct(private LeadService $leadService)
    {
    }

    public function index(Request $request): Response
    {
        $filters = $request->session()->get('lead.filters', [
            'search' => '',
            'status' => '',
            'sort' => 'desc',
        ]);

        $leads = $this->leadService->paginateForUser($request->user()->id, $filters);
        $summary = $this->leadService->summaryForUser($request->user()->id);

        return Inertia::render('Leads/Index', [
            'leads' => LeadResource::collection($leads),
            'filters' => $filters,
            'statuses' => LeadStatus::options(),
            'summary' => $summary,
        ]);
    }

    public function filters(Request $request)
    {
        $validated = $request->validate([
            'search' => ['nullable', 'string', 'max:120'],
            'status' => ['nullable', 'in:' . collect(LeadStatus::cases())->pluck('value')->implode(',')],
            'sort' => ['required', 'in:asc,desc'],
        ]);

        $request->session()->put('lead.filters', [
            'search' => trim($validated['search'] ?? ''),
            'status' => $validated['status'] ?? '',
            'sort' => $validated['sort'],
        ]);

        return to_route('leads.index');
    }

    public function clearFilters(Request $request)
    {
        $request->session()->forget('lead.filters');

        return to_route('leads.index');
    }

    public function create(): Response
    {
        return Inertia::render('Leads/Create', [
            'statuses' => LeadStatus::options(),
        ]);
    }

    public function store(StoreLeadRequest $request)
    {
        $this->leadService->createForUser($request->user()->id, $request->validated());

        return to_route('leads.index')->with('success', 'Lead created successfully.');
    }

    public function edit(Lead $lead): Response
    {
        $this->authorize('update', $lead);

        return Inertia::render('Leads/Edit', [
            'lead' => LeadResource::make($lead),
            'statuses' => LeadStatus::options(),
        ]);
    }

    public function update(UpdateLeadRequest $request, Lead $lead)
    {
        $this->authorize('update', $lead);

        $this->leadService->updateLead($lead, $request->validated());

        return to_route('leads.index')->with('success', 'Lead updated successfully.');
    }

    public function destroy(Lead $lead)
    {
        $this->authorize('delete', $lead);

        $this->leadService->deleteLead($lead);

        return to_route('leads.index')->with('success', 'Lead deleted successfully.');
    }
}
