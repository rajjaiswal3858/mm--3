'use client';

// Button that opens the header's appointment form, optionally with a message already written
// (client island for server pages).
import { ENQUIRY } from '@/content/marquis';
import { bus } from '@/lib/bus';
import BaseButton from '../base/BaseButton';

export default function EnquiryButton({ text = ENQUIRY.open, message }: { text?: string; message?: string }) {
  return <BaseButton text={text} big onClick={() => bus.emit('toggle-form', { message })} />;
}
