import { NavLink } from 'react-router';
import { mainLinks } from '../../constants/navigation';

export function NavLinks({ mobile = false }: { mobile?: boolean }) {
  return (
    <nav
      aria-label="Main"
      className={mobile ? 'flex flex-col' : 'hidden items-center gap-8 lg:flex xl:gap-10'}
    >
      {mainLinks.map(({ path, label }) => (
        <NavLink
          key={path}
          to={path}
          end={path !== '/shop'}
          className={`flex min-h-control items-center font-medium transition-colors hover:text-primary aria-[current=page]:font-bold aria-[current=page]:text-primary aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8 ${mobile ? 'py-2 text-base' : 'text-sm'}`}
        >
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
