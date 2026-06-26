import { useState } from 'react';

import {
  DataTable,
  ErrorMessage,
  Loading,
  PageHeader,
  Pagination,
  StatusChip,
} from '@/components/ui';
import { useAdminUsers } from '@/features/admin/hooks/useAdminQueries';
import { formatDate } from '@/utils/formatDate';

export function AdminUsersPage() {
  const [page, setPage] = useState(1);
  const usersQuery = useAdminUsers(page);

  return (
    <div className="space-y-6">
      <PageHeader description="Usuários cadastrados na PriceWise API." title="Usuários" />
      {usersQuery.isLoading ? <Loading label="Carregando usuários..." /> : null}
      {usersQuery.isError ? (
        <ErrorMessage message="Não foi possível carregar os usuários." />
      ) : null}
      {usersQuery.data ? (
        <>
          <DataTable>
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                  Nome
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                  E-mail
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                  Perfil
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                  Criado em
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {usersQuery.data.items.map((user) => (
                <tr key={user.id}>
                  <td className="px-4 py-4 font-medium text-slate-950">{user.name}</td>
                  <td className="px-4 py-4 text-sm text-slate-600">{user.email}</td>
                  <td className="px-4 py-4">
                    <StatusChip status={user.role} />
                  </td>
                  <td className="px-4 py-4">
                    <StatusChip isActive={user.isActive} />
                  </td>
                  <td className="px-4 py-4 text-sm text-slate-600">
                    {formatDate(user.createdAtUtc)}
                  </td>
                </tr>
              ))}
            </tbody>
          </DataTable>
          <Pagination
            hasNextPage={usersQuery.data.hasNextPage}
            hasPreviousPage={usersQuery.data.hasPreviousPage}
            onPageChange={setPage}
            page={usersQuery.data.page}
            totalItems={usersQuery.data.totalItems}
            totalPages={usersQuery.data.totalPages}
          />
        </>
      ) : null}
    </div>
  );
}
