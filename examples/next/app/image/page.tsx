import { Image } from "@auspices/iris";

export default function Page() {
  return (
    <Image
      alt="Study"
      src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32'/%3E"
      placeholder="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'/%3E"
      indicator
    />
  );
}
