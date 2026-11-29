/** The consent line under each form's button. */
export function PrivacyNote() {
  return (
    <p className="col-span-2 text-sm">
      Read how we handle your details in our{" "}
      <a href="/privacy-policy/" className="font-semibold underline decoration-primary decoration-2 underline-offset-4">
        Privacy Policy
      </a>
      .
    </p>
  );
}
