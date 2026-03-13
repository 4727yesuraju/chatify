import { Resend } from "resend";
import { ENV } from './env.js'

import "dotenv/config";

export const resendClient = new Resend(ENV.RESEND_API_KEY);

export const sender = {
  email: ENV.FROM_EMAIL,
  name: ENV.FROM_NAME,
};
