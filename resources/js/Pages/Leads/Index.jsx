import { Head, Link, useForm } from '@inertiajs/react'
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout'
import InputLabel from '@/Components/InputLabel'
import Pagination from '@/Components/Pagination'
import SecondaryButton from '@/Components/SecondaryButton'
import StatusBadge from '@/Components/StatusBadge'
import TextInput from '@/Components/TextInput'
import { appUrl } from '@/utils/common'

export default function Index({ leads, filters, statuses, summary }) {
    const filterForm = useForm({
        search: filters.search ?? '',
        status: filters.status ?? '',
        sort: filters.sort ?? 'desc',
    })

    const submitFilters = (event) => {
        event.preventDefault()
        filterForm.post(appUrl('/leads/filters'), {
            preserveScroll: true,
        })
    }

    return (
        <AuthenticatedLayout
            heading="Leads"
            subheading="Paginated, searchable, filterable, and sorted on the server."
        >
            <Head title="Leads" />

            <section className="summary-grid">
                <div className="summary-card">
                    <p className="summary-label">Total leads</p>
                    <p className="summary-number">{summary.total}</p>
                </div>
                {statuses.map((status) => (
                    <div key={status.value} className="summary-card">
                        <p className="summary-label">{status.label}</p>
                        <p className="summary-number">{summary.by_status[status.value] ?? 0}</p>
                    </div>
                ))}
            </section>

            <section className="page-card">
                <div className="page-topbar">
                    <div>
                        <p className="eyebrow">
                            Pipeline controls
                        </p>
                        <h2 className="page-title" style={{ marginTop: '0.7rem' }}>
                            Find and organize leads faster
                        </h2>
                    </div>
                </div>

                <form onSubmit={submitFilters} className="filters-grid">
                    <div className="field">
                        <InputLabel value="Search" />
                        <TextInput
                            value={filterForm.data.search}
                            onChange={(event) => filterForm.setData('search', event.target.value)}
                            placeholder="Search by name or email"
                        />
                    </div>

                    <div className="field">
                        <InputLabel value="Status" />
                        <select
                            value={filterForm.data.status}
                            onChange={(event) => filterForm.setData('status', event.target.value)}
                            className="field-select"
                        >
                            <option value="">All statuses</option>
                            {statuses.map((status) => (
                                <option key={status.value} value={status.value}>
                                    {status.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="field">
                        <InputLabel value="Sort" />
                        <select
                            value={filterForm.data.sort}
                            onChange={(event) => filterForm.setData('sort', event.target.value)}
                            className="field-select"
                        >
                            <option value="desc">Newest first</option>
                            <option value="asc">Oldest first</option>
                        </select>
                    </div>

                    <div className="button-row" style={{ alignItems: 'flex-end' }}>
                        <SecondaryButton type="submit">
                            Apply
                        </SecondaryButton>
                        <SecondaryButton
                            type="button"
                            onClick={() => filterForm.post(appUrl('/leads/filters/clear'))}
                        >
                            Reset
                        </SecondaryButton>
                    </div>
                </form>
            </section>

            <section className="table-card">
                <div className="table-header">
                    <div>
                        <p className="eyebrow">Directory</p>
                        <h2 className="table-title">Lead directory</h2>
                        <p className="table-subtitle">
                            {leads.meta?.total ?? 0} records across the current filter set.
                        </p>
                    </div>
                    <Link
                        href={appUrl('/leads/create')}
                        className="button-primary"
                    >
                        Add lead
                    </Link>
                </div>

                <div className="table-wrapper">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Lead</th>
                                <th>Contact</th>
                                <th>Status</th>
                                <th>Created</th>
                                <th className="table-actions-cell">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {leads.data.map((lead) => (
                                <tr key={lead.id}>
                                    <td>
                                        <div className="data-name">{lead.name}</div>
                                    </td>
                                    <td>
                                        <div>{lead.email}</div>
                                        <div className="data-meta">{lead.phone || 'No phone'}</div>
                                    </td>
                                    <td>
                                        <StatusBadge tone={lead.status_tone}>
                                            {lead.status_label}
                                        </StatusBadge>
                                    </td>
                                    <td>
                                        {lead.created_at}
                                    </td>
                                    <td className="table-actions-cell">
                                        <div className="table-actions">
                                            <Link
                                                href={appUrl(`/leads/${lead.id}/edit`)}
                                                className="button-secondary"
                                            >
                                                Edit
                                            </Link>
                                            <Link
                                                href={appUrl(`/leads/${lead.id}`)}
                                                method="delete"
                                                as="button"
                                                onBefore={() => window.confirm(`Delete ${lead.name}?`)}
                                                className="button-danger"
                                            >
                                                Delete
                                            </Link>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {!leads.data.length ? (
                                <tr>
                                    <td colSpan="5" className="table-empty">
                                        No leads found for the current filters.
                                    </td>
                                </tr>
                            ) : null}
                        </tbody>
                    </table>
                </div>

                <div className="table-footer">
                    <p className="subtle-copy">
                        Showing {leads.meta?.from ?? 0} to {leads.meta?.to ?? 0} of {leads.meta?.total ?? 0} leads.
                    </p>
                    <Pagination links={leads.links} />
                </div>
            </section>
        </AuthenticatedLayout>
    )
}
