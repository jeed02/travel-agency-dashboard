import * as Sentry from "@sentry/react-router";
//  profiling
import { nodeProfilingIntegration } from "@sentry/profiling-node";
//  profiling
Sentry.init({
    dsn: "https://95988ef2d8fa2b242f712a8dc18724ec@o4509963625758720.ingest.us.sentry.io/4509963632967680",
    // Adds request headers and IP for users, for more info visit:
    // https://docs.sentry.io/platforms/javascript/guides/react-router/configuration/options/#sendDefaultPii
    sendDefaultPii: true,
    //  logs
    // Enable logs to be sent to Sentry
    enableLogs: true,
    //  logs
    //  profiling
    integrations: [nodeProfilingIntegration()],
    //  profiling
    //  performance
    tracesSampleRate: 1.0, // Capture 100% of the transactions
    //  performance
    //  profiling
    profilesSampleRate: 1.0, // profile every transaction
    //  profiling
});