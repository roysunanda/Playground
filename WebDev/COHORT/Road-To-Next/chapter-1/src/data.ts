interface Ticket {
  id: number;
  title: string;
  content: string;
  status: "open" | "closed";
}

export const initialTickets: Ticket[] = [
  {
    id: 1,
    title: "Cannot reset password",
    content: "The reset link is not arriving in my inbox.",
    status: "open",
  },
  {
    id: 2,
    title: "Invoice has incorrect amount",
    content: "The latest invoice includes an unexpected charge.",
    status: "open",
  },
  {
    id: 3,
    title: "App crashes on startup",
    content: "The app closes immediately after I open it.",
    status: "closed",
  },
  {
    id: 4,
    title: "Update account email",
    content: "I need help changing the email address on my account.",
    status: "open",
  },
  {
    id: 5,
    title: "Unable to download report",
    content: "The report download stops before the file is saved.",
    status: "closed",
  },
  {
    id: 6,
    title: "Two-factor code not working",
    content: "The verification code is rejected even when entered promptly.",
    status: "open",
  },
  {
    id: 7,
    title: "Notification preferences",
    content: "I would like to stop receiving weekly email summaries.",
    status: "closed",
  },
  {
    id: 8,
    title: "Page loads slowly",
    content: "The dashboard takes several minutes to load.",
    status: "open",
  },
  {
    id: 9,
    title: "Duplicate payment",
    content: "My card appears to have been charged twice.",
    status: "open",
  },
  {
    id: 10,
    title: "Cannot upload profile photo",
    content: "The upload fails when I select a JPG image.",
    status: "closed",
  },
  {
    id: 11,
    title: "Workspace invitation missing",
    content: "A teammate has not received their invitation email.",
    status: "open",
  },
  {
    id: 12,
    title: "Search returns no results",
    content: "Searching for existing records displays an empty list.",
    status: "closed",
  },
  {
    id: 13,
    title: "Change subscription plan",
    content: "I need help moving to a different subscription plan.",
    status: "open",
  },
  {
    id: 14,
    title: "Exported file is empty",
    content: "The CSV export downloads but contains no records.",
    status: "open",
  },
  {
    id: 15,
    title: "Mobile layout issue",
    content: "Some buttons are cut off on my phone screen.",
    status: "closed",
  },
  {
    id: 16,
    title: "Account temporarily locked",
    content: "I cannot sign in after several failed login attempts.",
    status: "open",
  },
  {
    id: 17,
    title: "Wrong timezone in calendar",
    content: "Calendar events appear one hour earlier than expected.",
    status: "closed",
  },
  {
    id: 18,
    title: "Attachment will not open",
    content: "I receive an error when opening an attached PDF.",
    status: "open",
  },
  {
    id: 19,
    title: "Request account deletion",
    content: "Please explain how I can permanently delete my account.",
    status: "open",
  },
  {
    id: 20,
    title: "Dark mode setting not saved",
    content: "The display switches back to light mode after signing in.",
    status: "closed",
  },
  {
    id: 21,
    title: "Cannot add a team member",
    content: "The add-member form shows an error after submission.",
    status: "open",
  },
  {
    id: 22,
    title: "Receipt needed",
    content: "I need a receipt for my most recent purchase.",
    status: "closed",
  },
  {
    id: 23,
    title: "Keyboard shortcut not working",
    content: "The save shortcut does not work in the editor.",
    status: "open",
  },
  {
    id: 24,
    title: "Data appears outdated",
    content: "The dashboard is showing information from yesterday.",
    status: "open",
  },
  {
    id: 25,
    title: "Cannot remove saved card",
    content: "The billing page does not let me remove an old card.",
    status: "closed",
  },
  {
    id: 26,
    title: "Confirmation email not received",
    content: "I have not received the email to confirm my account.",
    status: "open",
  },
  {
    id: 27,
    title: "Browser compatibility problem",
    content: "The settings page does not display correctly in my browser.",
    status: "closed",
  },
  {
    id: 28,
    title: "Need help connecting calendar",
    content: "I cannot connect my external calendar account.",
    status: "open",
  },
  {
    id: 29,
    title: "Unexpected sign-out",
    content: "I am signed out whenever I refresh the page.",
    status: "open",
  },
  {
    id: 30,
    title: "Text is difficult to read",
    content: "Some labels have low contrast against the background.",
    status: "closed",
  },
  {
    id: 31,
    title: "Cannot edit saved record",
    content: "The edit form does not save changes to an existing record.",
    status: "open",
  },
  {
    id: 32,
    title: "Usage limit question",
    content: "I would like to understand the limits on my current plan.",
    status: "closed",
  },
  {
    id: 33,
    title: "App notification delayed",
    content: "Notifications arrive several minutes after the event.",
    status: "open",
  },
  {
    id: 34,
    title: "Incorrect name on profile",
    content: "My profile displays an old name after I updated it.",
    status: "open",
  },
  {
    id: 35,
    title: "Cannot print a page",
    content: "The print option produces a blank page.",
    status: "closed",
  },
  {
    id: 36,
    title: "Integration stopped syncing",
    content: "New records are no longer appearing from the integration.",
    status: "open",
  },
  {
    id: 37,
    title: "Need a copy of my data",
    content: "Please tell me how to download my account data.",
    status: "closed",
  },
  {
    id: 38,
    title: "Form submission error",
    content:
      "The form reports an error despite all required fields being filled.",
    status: "open",
  },
  {
    id: 39,
    title: "Language setting not applied",
    content:
      "The interface remains in English after I choose another language.",
    status: "open",
  },
  {
    id: 40,
    title: "Cannot reorder list items",
    content: "Dragging items does not change their order.",
    status: "closed",
  },
  {
    id: 41,
    title: "Billing address update",
    content: "I need to update the billing address on my account.",
    status: "open",
  },
  {
    id: 42,
    title: "Link opens the wrong page",
    content: "A link in the notification takes me to an unrelated page.",
    status: "closed",
  },
  {
    id: 43,
    title: "Session expires too quickly",
    content: "I have to sign in again after a short period of inactivity.",
    status: "open",
  },
  {
    id: 44,
    title: "Cannot view older messages",
    content: "The message history stops loading after the newest entries.",
    status: "open",
  },
  {
    id: 45,
    title: "Profile image appears blurry",
    content:
      "The uploaded profile image looks lower quality than the original.",
    status: "closed",
  },
  {
    id: 46,
    title: "Need to change username",
    content: "I would like to update the username shown on my profile.",
    status: "open",
  },
  {
    id: 47,
    title: "Report has wrong date range",
    content: "The report includes dates outside the selected range.",
    status: "closed",
  },
  {
    id: 48,
    title: "Cannot mute a conversation",
    content: "The mute setting turns off when I leave the page.",
    status: "open",
  },

  {
    id: 49,
    title: "Unexpected error on settings page",
    content: "An error appears when I open notification settings.",
    status: "open",
  },

  {
    id: 50,
    title: "Request feature information",
    content: "I would like to know whether scheduled exports are available.",
    status: "closed",
  },
];
