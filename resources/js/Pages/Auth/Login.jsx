import { Head, Link, useForm } from '@inertiajs/react'
import GuestLayout from '@/Layouts/GuestLayout'
import InputError from '@/Components/InputError'
import InputLabel from '@/Components/InputLabel'
import PrimaryButton from '@/Components/PrimaryButton'
import TextInput from '@/Components/TextInput'
import { appUrl } from '@/utils/common'

export default function Login() {
    const form = useForm({
        email: 'test@example.com',
        password: 'password',
        remember: true,
    })

    const submit = (event) => {
        event.preventDefault()
        form.post(appUrl('/login'))
    }

    return (
        <GuestLayout
            heading="Sign in"
            subheading="Use the seeded account or your own registered credentials to access the lead workspace."
        >
            <Head title="Login" />

            <form onSubmit={submit} className="form-shell">
                <div className="note-card">
                    <p className="mini-title">Welcome back</p>
                    <p className="page-copy" style={{ marginTop: '0.4rem' }}>
                        Sign in to manage your pipeline, filter leads, and continue from where you
                        left off.
                    </p>
                </div>

                <div className="field">
                    <InputLabel value="Email" />
                    <TextInput
                        type="email"
                        name="email"
                        value={form.data.email}
                        onChange={(event) => form.setData('email', event.target.value)}
                        placeholder="test@example.com"
                    />
                    <InputError message={form.errors.email} />
                </div>

                <div className="field">
                    <InputLabel value="Password" />
                    <TextInput
                        type="password"
                        name="password"
                        value={form.data.password}
                        onChange={(event) => form.setData('password', event.target.value)}
                        placeholder="password"
                    />
                    <InputError message={form.errors.password} />
                </div>

                <label className="button-link" style={{ justifyContent: 'flex-start', width: 'fit-content' }}>
                    <input
                        type="checkbox"
                        checked={form.data.remember}
                        onChange={(event) => form.setData('remember', event.target.checked)}
                        style={{ marginRight: '0.7rem' }}
                    />
                    Remember me
                </label>

                <PrimaryButton disabled={form.processing} style={{ width: '100%' }}>
                    {form.processing ? 'Signing in...' : 'Sign in'}
                </PrimaryButton>

                <p className="page-copy" style={{ textAlign: 'center', fontSize: '0.95rem' }}>
                    Need an account?{' '}
                    <Link href={appUrl('/register')} className="link-accent">
                        Create one
                    </Link>
                </p>
            </form>
        </GuestLayout>
    )
}
