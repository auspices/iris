import { useState } from "react";
import * as Iris from "../../src";

export default { title: "Components/Forms/Validation", id: "components-forms" };

export function Form() {
  const [saved, setSaved] = useState("");
  return (
    <Iris.Form
      onSubmit={(e) => {
        e.preventDefault();
        setSaved(String(new FormData(e.currentTarget).get("email")));
      }}
    >
      <Iris.Joined direction="vertical">
        <Iris.FormField name="email">
          <Iris.Joined>
            <Iris.FormLabel>Email</Iris.FormLabel>
            <Iris.FormControl asChild>
              <Iris.Input
                type="email"
                placeholder="Email"
                aria-label="Email"
                required
              />
            </Iris.FormControl>
          </Iris.Joined>
          <Iris.FormMessage match="valueMissing">
            Enter an email address.
          </Iris.FormMessage>
          <Iris.FormMessage match="typeMismatch">
            Use a complete address.
          </Iris.FormMessage>
        </Iris.FormField>
        <Iris.FormSubmit asChild>
          <Iris.Button>Subscribe</Iris.Button>
        </Iris.FormSubmit>
      </Iris.Joined>
      {saved && <output>Subscribed {saved}</output>}
    </Iris.Form>
  );
}

export function FormField() {
  return (
    <Iris.Form onSubmit={(e) => e.preventDefault()}>
      <Iris.FormField name="email">
        <Iris.Joined direction="vertical">
          <Iris.Joined>
            <Iris.FormLabel>Email</Iris.FormLabel>
            <Iris.FormControl asChild>
              <Iris.Input
                type="email"
                placeholder="Email"
                aria-label="Email"
                required
              />
            </Iris.FormControl>
          </Iris.Joined>
          <Iris.FormMessage match="valueMissing">
            Enter an email address.
          </Iris.FormMessage>
        </Iris.Joined>
      </Iris.FormField>
    </Iris.Form>
  );
}

export function FormLabel() {
  return (
    <Iris.Form onSubmit={(e) => e.preventDefault()}>
      <Iris.FormField name="email">
        <Iris.Joined direction="vertical">
          <Iris.Joined>
            <Iris.FormLabel>Email</Iris.FormLabel>
            <Iris.FormControl asChild>
              <Iris.Input type="email" autoComplete="email" />
            </Iris.FormControl>
          </Iris.Joined>
        </Iris.Joined>
      </Iris.FormField>
    </Iris.Form>
  );
}

export function FormControl() {
  return (
    <Iris.Form onSubmit={(e) => e.preventDefault()}>
      <Iris.FormField name="email">
        <Iris.Joined direction="vertical">
          <Iris.FormLabel>Contact email</Iris.FormLabel>
          <Iris.FormControl asChild>
            <Iris.Input type="email" defaultValue="studio@example.com" />
          </Iris.FormControl>
        </Iris.Joined>
      </Iris.FormField>
    </Iris.Form>
  );
}

export function FormMessage() {
  return (
    <Iris.Form onSubmit={(e) => e.preventDefault()}>
      <Iris.FormField name="email">
        <Iris.Joined direction="vertical">
          <Iris.FormControl asChild>
            <Iris.Input
              type="email"
              placeholder="Email"
              aria-label="Email"
              required
            />
          </Iris.FormControl>
          <Iris.FormMessage match="valueMissing">
            Enter an email address.
          </Iris.FormMessage>
          <Iris.FormMessage match="typeMismatch">
            Use a complete address.
          </Iris.FormMessage>
          <Iris.FormSubmit asChild>
            <Iris.Button>Subscribe</Iris.Button>
          </Iris.FormSubmit>
        </Iris.Joined>
      </Iris.FormField>
    </Iris.Form>
  );
}

export function FormValidityState() {
  return (
    <Iris.Form onSubmit={(e) => e.preventDefault()}>
      <Iris.FormField name="email">
        <Iris.Joined direction="vertical">
          <Iris.FormControl asChild>
            <Iris.Input
              type="email"
              placeholder="Email"
              aria-label="Email"
              required
            />
          </Iris.FormControl>
          <Iris.FormValidityState>
            {(validity) => (
              <Iris.Cell>
                {validity?.valid ? "Ready" : "Enter a valid email"}
              </Iris.Cell>
            )}
          </Iris.FormValidityState>
        </Iris.Joined>
      </Iris.FormField>
    </Iris.Form>
  );
}

export function FormSubmit() {
  const [sent, setSent] = useState(false);
  return (
    <Iris.Form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <Iris.FormField name="email">
        <Iris.Joined>
          <Iris.FormControl asChild>
            <Iris.Input
              type="email"
              placeholder="Email"
              aria-label="Email"
              required
            />
          </Iris.FormControl>
          <Iris.FormSubmit asChild>
            <Iris.Button>Subscribe</Iris.Button>
          </Iris.FormSubmit>
        </Iris.Joined>
        <Iris.FormMessage match="valueMissing">
          Enter an email address.
        </Iris.FormMessage>
      </Iris.FormField>
      {sent && <Iris.Notice>Subscribed</Iris.Notice>}
    </Iris.Form>
  );
}
