'use client';

// Contact › staircase title and chair cut-out beside the appointment form, then the introduction and
// contact details. New section (no counterpart in the original design), styled in styles/app.css
// (.c-contact). A valid submit opens the visitor's e-mail client with the request (see lib/enquiry.ts).
import type { CSSProperties } from 'react';
import { CONTACT, CONTACT_PAGE as C, PRODUCTS } from '@/content/marquis';
import { bus } from '@/lib/bus';
import { EnquiryValues, sendEnquiry } from '@/lib/enquiry';
import { useStringTune } from '@/lib/stringTune';
import BaseButton from '../base/BaseButton';
import BaseInput from '../base/BaseInput';
import { BaseImage, GridRow } from '../base/Base';

const FORM = 'contact-form';
const delay = (n: number) => ({ '--l-delay': String(n) }) as CSSProperties;

export default function ContactSection() {
  useStringTune((st) => {
    const onSubmit = (values: EnquiryValues) => {
      sendEnquiry(values);
      bus.emit('show-success-modal', true);
      document.documentElement.classList.add('-isolate');
      bus.emit('scroll-stop');
      bus.emit('form-send');
    };
    st.on(`form:submit:${FORM}`, onSubmit);
    return () => st.off(`form:submit:${FORM}`, onSubmit);
  });

  return (
    <section className="c-contact" string="" string-repeat="" string-id="contact" data-header-color="light">
      <GridRow className="contact-top">
        <div className="intro">
          <h1 className="title" aria-label={C.title.join(' ')}>
            {C.title.map((t, i) => (
              <span key={t} className="-a-to-top" style={delay(i * 0.12)} string="" aria-hidden="true">{t}</span>
            ))}
          </h1>
          <BaseImage nolazy className="chair" src="/images/marquis/spotlight/rossie-chair-cutout.webp" alt={PRODUCTS.rossieChair.name} />
        </div>
        <form className="card" action="" string="form" string-id={FORM} aria-labelledby="contact-form-title" onSubmit={(e) => e.preventDefault()}>
          <h2 className="-h4 -m-h5 card-title" id="contact-form-title">{C.formTitle}</h2>
          <BaseInput name={C.fields.name} forID="contact_name" autoComplete="name" stringRules="required|min:2" stringKey="name" string-input={`${FORM}[name]`} />
          <BaseInput name={C.fields.email} forID="contact_email" inputMode="email" autoComplete="email" stringRules="required|email" stringKey="email" string-input={`${FORM}[email]`} />
          <div className="pair">
            <BaseInput name={C.fields.phone} forID="contact_phone" inputMode="tel" autoComplete="tel" stringRules="required|min:6" stringKey="phone" string-input={`${FORM}[phone]`} />
            <BaseInput name={C.fields.location} forID="contact_location" stringRules="required" stringKey="location" string-input={`${FORM}[location]`} />
          </div>
          <BaseInput name={C.fields.message} isTextarea forID="contact_message" stringRules="required|min:10" stringKey="message" string-input={`${FORM}[message]`} />
          <div className="submit">
            <BaseButton text={C.submit} type="submit" ariaLabelledby={C.submit} />
          </div>
        </form>
      </GridRow>

      <GridRow className="contact-details">
        <h2 className="-h2 -m-h4 statement" string="split" string-split="line">{C.statement}</h2>
        <div className="copy">
          {C.intro.map((p) => <p key={p} className="-p">{p}</p>)}
        </div>
        <address className="info">
          <div>
            <a className="-h5" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <a className="-h5" href={`tel:${CONTACT.phone}`}>{CONTACT.phone}</a>
          </div>
          {CONTACT.offices.map((o) => (
            <div key={o.city}>
              <h3 className="-h5">{o.city}</h3>
              <p className="-m">{o.address}</p>
            </div>
          ))}
        </address>
      </GridRow>
    </section>
  );
}
