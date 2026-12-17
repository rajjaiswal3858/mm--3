'use client';

// Home › Enquiry / appointment request (Admission.vue, scope data-v-4b3f08f7).
// Blurred/sharp image pairs cross-fade via "admission-sequencer", auto-advancing every 6s (paused
// while hovered). The form is validated by StringTune's form module; a valid submit opens the
// visitor's e-mail client with the request (see lib/enquiry.ts) and shows the "Thank you" modal.
import { CSSProperties, useEffect, useRef } from 'react';
import { ENQUIRY, ROUTES } from '@/content/marquis';
import { bus } from '@/lib/bus';
import { EnquiryValues, sendEnquiry } from '@/lib/enquiry';
import { getStringTune, useStringTune } from '@/lib/stringTune';
import TLink from '../app/TLink';
import BaseButton from '../base/BaseButton';
import BaseInput from '../base/BaseInput';
import { BaseImage, GridRow } from '../base/Base';

const S = 'data-v-4b3f08f7';
const V = { [S]: '' };
const LAST_STEP = 2;

export default function Admission({ scope }: { scope: string }) {
  const checkbox = useRef<HTMLInputElement>(null);
  const step = useRef(0);
  const timer = useRef<number | null>(null);

  const advance = () => {
    const next = (step.current + 1) % (LAST_STEP + 1);
    getStringTune()?.emit('sequence', { slider: 'admission-sequencer', step: next, direction: 1 });
  };
  const start = () => { if (!timer.current) timer.current = window.setInterval(advance, 6000); };
  const stop = () => { if (timer.current) { clearInterval(timer.current); timer.current = null; } };

  useEffect(() => {
    start();
    return stop;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useStringTune((st) => {
    const onSubmit = (values: EnquiryValues) => {
      sendEnquiry(values);
      bus.emit('show-success-modal', true);
      document.documentElement.classList.add('-isolate');
      bus.emit('scroll-stop');
      bus.emit('form-send');
      if (checkbox.current) checkbox.current.checked = false;
    };
    const onActive = (e: { step: number }) => { step.current = e.step; };
    st.on('form:submit:admission-form', onSubmit);
    st.on('sequence:active:admission-sequencer', onActive);
    return () => {
      st.off('form:submit:admission-form', onSubmit);
      st.off('sequence:active:admission-sequencer', onActive);
    };
  });

  return (
    <section className="c-admission" string="" string-repeat="" string-id="admission" data-header-color="dark" {...{ [scope]: '' }} {...V}>
      <div className="sequence-canvas" onMouseEnter={stop} onMouseLeave={start} string="sequence" string-leaving-duration="admission-sequencer[3000]" string-entering-duration="admission-sequencer[0]" string-active-step="admission-sequencer[0]" {...V}>
        <BaseImage scope={S} fit className="i i-1" src="/images/main/admission-1-blured.webp" string="sequence" string-sequence-trigger="admission-sequencer[0]" />
        <BaseImage scope={S} fit className="i i-2" src="/images/main/admission-2-blured.webp" string="sequence" string-sequence-trigger="admission-sequencer[1]" />
        <BaseImage scope={S} fit className="i i-2" src="/images/main/admission-3-blured.webp" string="sequence" string-sequence-trigger="admission-sequencer[2]" />
        <BaseImage scope={S} fit className="i-c i-1" src="/images/main/admission-1.webp" string="sequence" string-sequence-trigger="admission-sequencer[0]" />
        <BaseImage scope={S} fit className="i-c i-2" src="/images/main/admission-2.webp" string="sequence" string-sequence-trigger="admission-sequencer[1]" />
        <BaseImage scope={S} fit className="i-c i-2" src="/images/main/admission-3.webp" string="sequence" string-sequence-trigger="admission-sequencer[2]" />
      </div>
      <svg className="addmission-path" viewBox="0 0 1440 1080" preserveAspectRatio="none" {...V}>
        <linearGradient id="addmission-path-gradient" x1="0" y1="0" x2="0" y2="1" {...V}>
          <stop offset="0" stopColor="#f1eade" {...V} />
          <stop offset=".35" stopColor="#fff" {...V} />
          <stop offset="0.7" stopColor="#fff" {...V} />
          <stop offset="1" stopColor="#f1eade" {...V} />
        </linearGradient>
        <path fill="none" stroke="url(#addmission-path-gradient)" strokeWidth="1" d="M545.1,144c-1556.1,171,838.3,414,874.4,310,20.7-59.5-656.2,120-1036.9,41s951.1,62,596,441" vectorEffect="non-scaling-stroke" {...V} />
      </svg>
      <div className="title" {...V}>
        <span className="-lrg-max" style={{ '--dx': '0.25', '--dy': '-1' } as CSSProperties} aria-hidden="true" string="split" string-split="char[random(0,10)]" {...V}>
          Enquiry
        </span>
      </div>
      <GridRow scope={S} string="sequence">
        <form action="" string="form" string-id="admission-form" onSubmit={(e) => e.preventDefault()} {...V}>
          <BaseInput scope={S} className="name" cols="6" name1={ENQUIRY.fields.name.l1} name2={ENQUIRY.fields.name.l2} itsPlaceholder={ENQUIRY.fields.name.placeholder} forID="full_name" autoComplete="name" stringRules="required|min:2" stringKey="name" string-input="admission-form[name]" />
          <BaseInput scope={S} className="email" cols="6" name1={ENQUIRY.fields.email.l1} name2={ENQUIRY.fields.email.l2} itsPlaceholder={ENQUIRY.fields.email.placeholder} forID="email_address" inputMode="email" autoComplete="email" stringRules="required|email" stringKey="email" string-input="admission-form[email]" />
          <BaseInput scope={S} className="country" cols="6" name={ENQUIRY.fields.phone.label} itsPlaceholder={ENQUIRY.fields.phone.placeholder} forID="phone" inputMode="tel" autoComplete="tel" stringRules="required|min:6" stringKey="phone" string-input="admission-form[phone]" />
          <BaseInput scope={S} className="city" cols="6" name={ENQUIRY.fields.city.label} itsPlaceholder={ENQUIRY.fields.city.placeholder} forID="city" autoComplete="address-level2" stringRules="required" stringKey="city" string-input="admission-form[city]" />
          <BaseInput scope={S} className="tta" cols="6" name1={ENQUIRY.fields.message.l1} name2={ENQUIRY.fields.message.l2} isTextarea itsPlaceholder={ENQUIRY.fields.message.placeholder} forID="message" stringRules="required|min:10" stringKey="message" string-input="admission-form[message]" />
          <div className="agreement checkbox-wrap -m" string-input="admission-form[agreement]" {...V}>
            <input ref={checkbox} type="checkbox" name="" id="agreement" string-input="checked" {...V} />
            <span className="checkmark" {...V} />
            <label htmlFor="agreement" {...V}>
              {ENQUIRY.agreement}
              <br {...V} />
              <TLink href={ROUTES.privacy} className="" {...V}>{ENQUIRY.policyLink}</TLink>
            </label>
            <div className="string-errors -mm -m-m validation" string-input="error[agreement]" {...V} />
          </div>
          <div className="button-wrap" {...V}>
            <BaseButton text={ENQUIRY.submit} big />
          </div>
        </form>
      </GridRow>
    </section>
  );
}
