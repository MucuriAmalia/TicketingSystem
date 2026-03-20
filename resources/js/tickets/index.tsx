import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function Tickets({ tickets }) {
  // Simple function to display priority with a colored badge
  const renderPriority = (priority: string) => {
    const colors: Record<string, string> = {
      low: 'bg-gray-200 text-gray-800',
      medium: 'bg-blue-200 text-blue-800',
      high: 'bg-orange-200 text-orange-800',
      critical: 'bg-red-200 text-red-800',
    };
    return <Badge className={colors[priority]}>{priority}</Badge>;
  };

  return (
    <AppLayout breadcrumbs={[{ title: 'Tickets', href: '/tickets' }]}>
      <Head title="Tickets" />

      <Card>
        <CardHeader>
          <CardTitle>All Tickets</CardTitle>
        </CardHeader>
        <CardContent>
          <table className="min-w-full border divide-y divide-border">
            <thead className="bg-muted/20">
              <tr>
                <th className="px-4 py-2 text-left">ID</th>
                <th className="px-4 py-2 text-left">Title</th>
                <th className="px-4 py-2 text-left">Department</th>
                <th className="px-4 py-2 text-left">Priority</th>
                <th className="px-4 py-2 text-left">Created By</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {tickets.map((ticket: any) => (
                <tr key={ticket.id}>
                  <td className="px-4 py-2">{ticket.id}</td>
                  <td className="px-4 py-2">{ticket.title}</td>
                  <td className="px-4 py-2">{ticket.department}</td>
                  <td className="px-4 py-2">{renderPriority(ticket.priority)}</td>
                  <td className="px-4 py-2">{ticket.created_by}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </AppLayout>
  );
}