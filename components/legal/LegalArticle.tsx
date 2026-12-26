import type { ReactNode } from 'react';

const prose = [
  '[&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-white [&_h2]:mt-12 [&_h2]:mb-4',
  '[&_p]:leading-relaxed [&_p]:mb-4 [&_ul]:leading-relaxed [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_li]:mb-2',
  '[&_strong]:text-white [&_a]:text-[#F43F5E] [&_a]:font-medium [&_a:hover]:underline',
].join(' ');

type Props = { title: string; updated: string; children: ReactNode };

export default function LegalArticle({ title, updated, children }: Props) {
  return (
    <main className="min-h-screen bg-[#0C0014]">
      <article className="max-w-3xl mx-auto px-4 sm:px-6 pt-28 md:pt-36 pb-16 md:pb-24">
        <h1 className="text-[clamp(36px,5vw,52px)] leading-tight tracking-tight font-bold text-white mb-3">{title}</h1>

        <p className="text-[#A9A1B6] text-base mb-8">{updated}</p>

        <div className={`text-[#C9C3D4] ${prose}`}>{children}</div>
      </article>
    </main>
  );
}

/** A table on a computer, and a list of cards on a phone, so nothing scrolls sideways. */
export function LegalTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <table className="block sm:table w-full mb-6 text-left text-[15px] leading-normal rounded-lg border border-white/[0.12]">
      <thead className="sr-only sm:not-sr-only sm:table-header-group text-white">
        <tr className="border-b border-white/[0.12]">
          {head.map(cell => (
            <th key={cell} scope="col" className="px-4 py-3 font-semibold">
              {cell}
            </th>
          ))}
        </tr>
      </thead>

      <tbody className="block sm:table-row-group">
        {rows.map(([name, ...cells]) => (
          <tr key={name} className="block sm:table-row px-4 py-3 border-b border-white/[0.08] last:border-0 align-top">
            <th scope="row" className="block sm:table-cell sm:w-2/5 sm:px-4 sm:py-3 font-medium text-white">
              {name}
            </th>

            {cells.map((cell, index) => (
              <td key={cell} className="block sm:table-cell mt-1.5 sm:mt-0 sm:px-4 sm:py-3">
                <span className="sm:hidden text-[#A9A1B6]">{head[index + 1]}: </span>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
