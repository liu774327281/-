
import React from 'react';
import { COLORS } from '../constants';

interface Column<T> {
  title: string;
  dataIndex: keyof T | string;
  render?: (value: any, record: T) => React.ReactNode;
  width?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  loading?: boolean;
}

function DataTable<T extends { id: string | number }>({ columns, data, loading }: DataTableProps<T>) {
  if (loading) {
    return (
      <div className="bg-white rounded border border-[#ebeef5] overflow-hidden">
        <div className="animate-pulse">
          <div className="h-12 bg-gray-50 border-b border-[#ebeef5]" />
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-14 border-b border-[#ebeef5] bg-white opacity-50" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded border border-[#ebeef5] overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="bg-[#f5f7fa] text-[#909399] font-semibold border-b border-[#ebeef5]">
          <tr>
            {columns.map((col, idx) => (
              <th 
                key={idx} 
                className="px-4 py-3 whitespace-nowrap"
                style={{ width: col.width }}
              >
                {col.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#ebeef5]">
          {data.length > 0 ? (
            data.map((row) => (
              <tr 
                key={row.id} 
                className="hover:bg-[#f5f7fa] transition-colors group"
              >
                {columns.map((col, idx) => (
                  <td key={idx} className="px-4 py-4 text-[#606266]">
                    {col.render 
                      ? col.render(row[col.dataIndex as keyof T], row) 
                      : (row[col.dataIndex as keyof T] as unknown as string)}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="px-4 py-10 text-center text-gray-400 italic">
                No data available
              </td>
            </tr>
          )}
        </tbody>
      </table>
      
      <div className="px-4 py-3 border-t border-[#ebeef5] flex items-center justify-between text-[#606266] text-xs">
        <div>Total {data.length} items</div>
        <div className="flex gap-2">
          <button className="px-2 py-1 rounded hover:bg-gray-100 disabled:opacity-30 cursor-pointer">
            <i className="fa-solid fa-chevron-left"></i>
          </button>
          {[1, 2, 3].map(p => (
            <button key={p} className={`w-6 h-6 rounded flex items-center justify-center ${p === 1 ? 'bg-[#409EFF] text-white' : 'hover:text-[#409EFF]'}`}>
              {p}
            </button>
          ))}
          <button className="px-2 py-1 rounded hover:bg-gray-100 cursor-pointer">
            <i className="fa-solid fa-chevron-right"></i>
          </button>
        </div>
      </div>
    </div>
  );
}

export default DataTable;
