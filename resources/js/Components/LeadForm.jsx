import { useForm } from '@inertiajs/react'
import InputError from '@/Components/InputError'
import InputLabel from '@/Components/InputLabel'
import PrimaryButton from '@/Components/PrimaryButton'
import SecondaryButton from '@/Components/SecondaryButton'
import TextInput from '@/Components/TextInput'
import { appUrl } from '@/utils/common'

export default function LeadForm({ lead = null, statuses = [], action, method = 'post' }) {
    const form = useForm({
        name: lead?.name ?? '',
        email: lead?.email ?? '',
        phone: lead?.phone ?? '',
        status: lead?.status ?? statuses[0]?.value ?? 'new',
    })

    const submit = (event) => {
        event.preventDefault()

        if (method === 'put') {
            form.put(appUrl(action))
            return
        }

        form.post(appUrl(action))
    }

    return (
        <form onSubmit={submit} className="form-shell">
            <div className="form-note">
                Fill in the lead details below. Validation runs on the server, and the current
                status drives the pipeline summary.
            </div>

            <div className="form-two">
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
            </div>

            <div className="field">
                <InputLabel value="Phone" />
                <TextInput
                    name="phone"
                    value={form.data.phone}
                    onChange={(event) => form.setData('phone', event.target.value)}
                    placeholder="+1 555 000 0000"
                />
                <InputError message={form.errors.phone} />
            </div>

            <div className="field">
                <InputLabel value="Status" />
                <select
                    name="status"
                    value={form.data.status}
                    onChange={(event) => form.setData('status', event.target.value)}
                    className="field-select"
                >
                    {statuses.map((status) => (
                        <option key={status.value} value={status.value}>
                            {status.label}
                        </option>
                    ))}
                </select>
                <InputError message={form.errors.status} />
            </div>

            <div className="button-row">
                <PrimaryButton disabled={form.processing}>
                    {form.processing ? 'Saving...' : 'Save Lead'}
                </PrimaryButton>
                <SecondaryButton type="button" onClick={() => window.history.back()}>
                    Cancel
                </SecondaryButton>
            </div>
        </form>
    )
}
