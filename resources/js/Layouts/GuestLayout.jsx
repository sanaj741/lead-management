import { Link } from '@inertiajs/react'
import { appUrl } from '@/utils/common'

export default function GuestLayout({ children, heading, subheading }) {
    return (
        <div className="auth-shell">
            <div className="auth-inner">
                <div className="auth-grid">
                    <section className="auth-hero">
                        <div className="brand-pill">Lead Management</div>
                        <h1 className="hero-title">A sharper workspace for capturing and closing leads.</h1>
                        <p className="hero-copy">
                            Built with Laravel, Inertia, and React, this interface focuses on
                            clarity, speed, and a dashboard feel that is easy to scan.
                        </p>

                        <div className="action-row" style={{ marginTop: '1.6rem' }}>
                            <Link href={appUrl('/login')} className="button-primary">
                                Sign in
                            </Link>
                            <Link href={appUrl('/register')} className="button-secondary">
                                Create account
                            </Link>
                        </div>
                    </section>

                    <section className="auth-panel">
                        {heading ? (
                            <>
                                <h2 className="page-title">{heading}</h2>
                                {subheading ? <p className="page-copy">{subheading}</p> : null}
                            </>
                        ) : null}
                        <div style={{ marginTop: heading ? '1.5rem' : 0 }}>{children}</div>
                    </section>
                </div>
            </div>
        </div>
    )
}
