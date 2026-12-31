import type { InputHTMLAttributes } from 'react';
import type { EmployeeDetails } from '@/config/globalTypes/EmployeeDetails.ts';
import { Field, inputClass } from '../../RegistrationPage/UserStep.tsx';

export interface StepProps {
  details: EmployeeDetails;
  onChange: (changes: Partial<EmployeeDetails>) => void;
}

interface TextFieldProps
  extends StepProps,
    Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'value' | 'onChange' | 'name'> {
  name: keyof EmployeeDetails;
  label: string;
  hint?: string;
}

const TODAY = new Date().toISOString().slice(0, 10);

const BANKS = [
  'Access Bank', 'Citibank Nigeria', 'Ecobank Nigeria', 'Fidelity Bank', 'First Bank of Nigeria',
  'First City Monument Bank (FCMB)', 'Globus Bank', 'Guaranty Trust Bank (GTBank)', 'Jaiz Bank',
  'Keystone Bank', 'Kuda', 'Lotus Bank', 'Moniepoint', 'OPay', 'PalmPay', 'Polaris Bank',
  'Premium Trust Bank', 'Providus Bank', 'Stanbic IBTC Bank', 'Standard Chartered Bank',
  'Sterling Bank', 'SunTrust Bank', 'TAJBank', 'Titan Trust Bank', 'Union Bank of Nigeria',
  'United Bank for Africa (UBA)', 'Unity Bank', 'Wema Bank', 'Zenith Bank',
];

function TextField({ name, label, hint, details, onChange, ...input }: TextFieldProps) {
  return (
    <Field id={`invite-${name}`} label={label} hint={hint}>
      <input
        id={`invite-${name}`}
        required
        value={details[name]}
        onChange={(event) => onChange({ [name]: event.target.value })}
        className={inputClass}
        {...input}
      />
    </Field>
  );
}

/* Spaces and dashes are dropped, so a number pasted in groups still fits. */
function NumberField({ length, ...props }: TextFieldProps & { length: number }) {
  return (
    <TextField
      {...props}
      inputMode="numeric"
      autoComplete="off"
      pattern={`[0-9]{${length}}`}
      title={`${length} digits`}
      onChange={(changes) =>
        props.onChange({
          [props.name]: changes[props.name]?.replace(/\D/g, '').slice(0, length),
        })
      }
    />
  );
}

export function AboutYouStep(props: StepProps) {
  const { details, onChange } = props;

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          {...props}
          name="dateOfBirth"
          label="Date of birth"
          type="date"
          min="1900-01-01"
          max={TODAY}
          autoComplete="bday"
        />
        <Field id="invite-gender" label="Gender">
          <select
            id="invite-gender"
            required
            value={details.gender}
            onChange={(event) => onChange({ gender: event.target.value })}
            className={inputClass}
          >
            <option value="">Choose one</option>
            <option>Female</option>
            <option>Male</option>
            <option>Prefer not to say</option>
          </select>
        </Field>
      </div>
      <TextField
        {...props}
        name="homeAddress"
        label="Home address"
        maxLength={255}
        autoComplete="street-address"
        placeholder="Street, city and state"
      />
      <NumberField
        {...props}
        name="nin"
        label="National Identification Number (NIN)"
        hint="11 digits. Dial *346# on your registered phone to find it."
        length={11}
      />
    </>
  );
}

export function BankStep(props: StepProps) {
  return (
    <>
      <TextField
        {...props}
        name="bankName"
        label="Bank"
        hint="Pick from the list, or type the name if yours isn’t there."
        maxLength={100}
        list="invite-banks"
        autoComplete="off"
        placeholder="Start typing your bank’s name"
      />
      <datalist id="invite-banks">
        {BANKS.map((bank) => (
          <option key={bank} value={bank} />
        ))}
      </datalist>
      <NumberField {...props} name="bankAccountNumber" label="Account number" hint="10 digits." length={10} />
      <TextField
        {...props}
        name="bankAccountName"
        label="Account name"
        hint="Exactly as it appears at your bank."
        maxLength={120}
        autoComplete="off"
      />
    </>
  );
}

export function NextOfKinStep(props: StepProps) {
  return (
    <>
      <TextField {...props} name="nextOfKinName" label="Full name" maxLength={120} autoComplete="off" />
      <TextField
        {...props}
        name="nextOfKinRelationship"
        label="Relationship to you"
        maxLength={50}
        autoComplete="off"
        placeholder="For example, sister or spouse"
      />
      <TextField
        {...props}
        name="nextOfKinPhone"
        label="Phone number"
        type="tel"
        pattern="\+?[0-9 \(\)\-]{7,19}"
        title="A phone number with at least 7 digits"
        maxLength={20}
        autoComplete="off"
      />
    </>
  );
}
