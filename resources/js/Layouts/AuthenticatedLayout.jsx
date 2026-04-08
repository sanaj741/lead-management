import { Link, usePage } from '@inertiajs/react'
import FlashMessage from '@/Components/FlashMessage'
import { appUrl, currentPath, pathIsActive } from '@/utils/common'

export default function AuthenticatedLayout({ children, heading, subheading }) {
    const { auth, flash } = usePage().props
    const { url } = usePage()
    const path = currentPath(url)

    const isLeadsTabActive = pathIsActive(path, '/leads/*')
    const isNewLeadTabActive = pathIsActive(path, '/leads/create')

    return (
        <div className="dashboard-shell">
            <div className="dashboard-inner">
                <header className="dashboard-header">
                    <div className="page-topbar">
                        <div>
                            <div className="section-pill">Lead Management</div>
                            <h1 className="page-title" style={{ marginTop: '1rem' }}>
                                {heading ?? 'Dashboard'}
                            </h1>
                            {subheading ? <p className="page-copy">{subheading}</p> : null}
                        </div>

                        <div className="toolbar-row nav-tabs">
                            <div className="subtle-copy">
                                Signed in as <strong style={{ color: '#0f172a' }}>{auth.user?.name}</strong>
                            </div>
                            <Link
                                href={appUrl('/leads')}
                                className={`button-link ${isLeadsTabActive ? 'nav-tab-active' : ''}`}
                            >
                                Leads
                            </Link>
                            <Link
                                href={appUrl('/leads/create')}
                                className={`button-link ${isNewLeadTabActive ? 'nav-tab-active' : ''}`}
                            >
                                New Lead
                            </Link>
                            <Link href={appUrl('/logout')} method="post" as="button" className="button-secondary">
                                Logout
                            </Link>
                        </div>
                    </div>
                </header>

                <main className="page-stack">
                    <FlashMessage message={flash.success} />
                    <FlashMessage message={flash.error} tone="error" />
                    {children}
                </main>
            </div>
        </div>
    )
}
