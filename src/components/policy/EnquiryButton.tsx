'use client';

// "Book Appointment" button that opens the header's appointment form (client island for server pages).
import { ENQUIRY } from '@/content/marquis';
import { bus } from '@/lib/bus';
import BaseButton from '../base/BaseButton';

export default function EnquiryButton({ text = ENQUIRY.open }: { text?: string }) {
  return <BaseButton text={text} big onClick={() => bus.emit('toggle-form')} />;
}
