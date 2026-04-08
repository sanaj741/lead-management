import { Head, Link } from '@inertiajs/react'
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout'
import LeadForm from '@/Components/LeadForm'
import { appUrl } from '@/utils/common'

export default function Edit({ lead, statuses }) {
    const leadData = lead?.data ?? lead ?? {}

    return (
        <AuthenticatedLayout
            heading="Edit lead"
            subheading="Update the lead record and keep the pipeline current."
        >
            <Head title={`Edit ${leadData.name ?? 'Lead'}`} />

            <section className="lead-layout">
                <div className="info-card">
                    <p className="eyebrow">Editing</p>
                    <h2 className="page-title" style={{ fontSize: '1.7rem', marginTop: '0.8rem' }}>
                        {leadData.name}
                    </h2>
                    <p className="page-copy" style={{ marginTop: '0.8rem' }}>
                        Update contact details and move the lead between stages as needed.
                    </p>

                    <div className="mini-card" style={{ marginTop: '1rem' }}>
                        <div className="toolbar-row" style={{ justifyContent: 'space-between' }}>
                            <span className="subtle-copy">Current status</span>
                            <span style={{ color: '#fff', fontWeight: 700 }}>
                                {statuses.find((status) => status.value === leadData.status)?.label ??
                                    leadData.status}
                            </span>
                        </div>
                        <div className="toolbar-row" style={{ justifyContent: 'space-between' }}>
                            <span className="subtle-copy">Email</span>
                            <span style={{ color: '#fff', fontWeight: 700 }}>{leadData.email}</span>
                        </div>
                    </div>

                    <Link
                        href={appUrl('/leads')}
                        className="button-secondary"
                        style={{ marginTop: '1rem' }}
                    >
                        Back to list
                    </Link>
                </div>

                <div className="form-card">
                    <div style={{ marginBottom: '1.25rem' }}>
                        <h2 className="page-title" style={{ fontSize: '1.5rem' }}>
                            Edit lead
                        </h2>
                        <p className="page-copy" style={{ marginTop: '0.4rem' }}>
                            Make your changes and save them.
                        </p>
                    </div>

                    <LeadForm
                        action={appUrl(`/leads/${leadData.id}`)}
                        method="put"
                        lead={leadData}
                        statuses={statuses}
                    />
                </div>
            </section>
        </AuthenticatedLayout>
    )
}
