export interface PaymentPayload {
  amount: number;
  currency: "aed" | "usd" | "inr"; // add supported currencies
  type: "PLAN" | "PRODUCT" | "FEATURED_ADS"; // define possible types
  userId: string;
  typeId: string;
}

export interface PaymentIntentResponse {
  statusCode: number;
  timestamp: string; // ISO date string
  data: {
    message: string;
    paymentIntentId: string;
    amount: number;
    currency: string;
    secret: string;
    paymentIntent: {
      id: string;
      object: string;
      amount: number;
      amount_capturable: number;
      amount_details: {
        tip: Record<string, unknown>;
      };
      amount_received: number;
      application: string | null;
      application_fee_amount: number | null;
      automatic_payment_methods: {
        allow_redirects: string;
        enabled: boolean;
      };
      canceled_at: number | null;
      cancellation_reason: string | null;
      capture_method: string;
      client_secret: string;
      confirmation_method: string;
      created: number; // Unix timestamp
      currency: string;
      customer: string | null;
      description: string | null;
      invoice: string | null;
      last_payment_error: unknown | null;
      latest_charge: string | null;
      livemode: boolean;
      metadata: Record<string, unknown>;
      next_action: unknown | null;
      on_behalf_of: string | null;
      payment_method: string | null;
      payment_method_configuration_details: {
        id: string;
        parent: string | null;
      };
      payment_method_options: {
        card: {
          installments: unknown | null;
          mandate_options: unknown | null;
          network: string | null;
          request_three_d_secure: string;
        };
        link: {
          persistent_token: string | null;
        };
      };
      payment_method_types: string[];
      processing: unknown | null;
      receipt_email: string | null;
      review: string | null;
      setup_future_usage: string | null;
      shipping: string | null;
      source: string | null;
      statement_descriptor: string | null;
      statement_descriptor_suffix: string | null;
      status: string;
      transfer_data: string | null;
      transfer_group: string | null;
    };
    status: string;
  };
}
