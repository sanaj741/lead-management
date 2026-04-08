import { Head, Link, useForm } from '@inertiajs/react'
import GuestLayout from '@/Layouts/GuestLayout'
import InputError from '@/Components/InputError'
import InputLabel from '@/Components/InputLabel'
import PrimaryButton from '@/Components/PrimaryButton'
import TextInput from '@/Components/TextInput'
import { appUrl } from '@/utils/common'

export default function Register() {
    const form = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    })

    const submit = (event) => {
        event.preventDefault()
        form.post(appUrl('/register'))
    }

    return (
        <GuestLayout
            heading="Create account"
            subheading="Register a new user to start managing leads inside the Inertia workspace."
        >
            <Head title="Register" />

            <form onSubmit={submit} className="form-shell">
                <div className="note-card">
                    <p className="mini-title">Create your workspace access</p>
                    <p className="page-copy" style={{ marginTop: '0.4rem' }}>
                        After registration, you&apos;ll land directly in the lead dashboard with a fresh user account.
                    </p>
                </div>

                <div className="field">
                    <InputLabel value="Name" />
                    <TextInput
                        name="name"
                        value={form.data.name}
                        onChange={(event) => form.setData('name', event.target.value)}
                        placeholder="Jane Cooper"
                    />
                    <InputError message={form.errors.name} />
                </div>

                <div className="field">
                    <InputLabel value="Email" />
                    <TextInput
                        type="email"
                        name="email"
                        value={form.data.email}
                        onChange={(event) => form.setData('email', event.target.value)}
                        placeholder="jane@example.com"
                    />
                    <InputError message={form.errors.email} />
                </div>

                <div className="form-two">
                    <div className="field">
                        <InputLabel value="Password" />
                        <TextInput
                            type="password"
                            name="password"
                            value={form.data.password}
                            onChange={(event) => form.setData('password', event.target.value)}
                            placeholder="Minimum 8 characters"
                        />
                        <InputError message={form.errors.password} />
                    </div>

                    <div className="field">
                        <InputLabel value="Confirm password" />
                        <TextInput
                            type="password"
                            name="password_confirmation"
                            value={form.data.password_confirmation}
                            onChange={(event) =>
                                form.setData('password_confirmation', event.target.value)
                            }
                            placeholder="Repeat password"
                        />
                    </div>
                </div>

                <PrimaryButton disabled={form.processing} style={{ width: '100%' }}>
                    {form.processing ? 'Creating account...' : 'Create account'}
                </PrimaryButton>

                <p className="page-copy" style={{ textAlign: 'center', fontSize: '0.95rem' }}>
                    Already have an account?{' '}
                    <Link href={appUrl('/login')} className="link-accent">
                        Sign in
                    </Link>
                </p>
            </form>
        </GuestLayout>
    )
}



