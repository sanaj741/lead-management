import { Head, Link } from '@inertiajs/react'
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout'
import LeadForm from '@/Components/LeadForm'
import { appUrl } from '@/utils/common'

export default function Create({ statuses }) {
    return (
        <AuthenticatedLayout
            heading="Create lead"
            subheading="Add a new lead to your workspace and classify it right away."
        >
            <Head title="Create Lead" />

            <section className="lead-layout">
                <div className="info-card">
                    <h2 className="page-title" style={{ fontSize: '1.5rem' }}>Lead capture guide</h2>
                        <div className="page-copy" style={{ marginTop: '1rem' }}>
                            <p>
                                Use this form when a new contact arrives from a form fill, referral, or
                                manual import.
                            </p>
                        </div>

                    <div className="mini-card" style={{ marginTop: '1rem' }}>
                        <p className="eyebrow">
                            Status options
                        </p>
                        <div className="status-list">
                            {statuses.map((status) => (
                                <span key={status.value} className="status-chip">
                                    {status.label}
                                </span>
                            ))}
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
                            New lead
                        </h2>
                        <p className="page-copy" style={{ marginTop: '0.4rem' }}>
                            All fields are validated on the server.
                        </p>
                    </div>

                    <LeadForm action={appUrl('/leads')} statuses={statuses} />
                </div>
            </section>
        </AuthenticatedLayout>
    )
}
