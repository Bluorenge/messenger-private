import { AuthGuard } from '@/shared/components/AuthGuard';

export default function MessangerLayout({ children }: { children: React.ReactNode }) {
    return <AuthGuard>{children}</AuthGuard>;
}
