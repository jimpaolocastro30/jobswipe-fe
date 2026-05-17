import { RecruiterSubnav } from "@/components/recruiter/recruiter-subnav";

export default function RecruiterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-6">
      <RecruiterSubnav />
      {children}
    </div>
  );
}
