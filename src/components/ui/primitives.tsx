import Link from 'next/link';
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';

import { Icon } from '@/components/brand/Icon';
import { cn } from '@/lib/utils';
import { fixTypography } from '@/lib/typography';

/* ---------------------------------------------------------------- Text --- */

/**
 * Vysází text s opravenou českou typografií — nezlomitelné mezery
 * po předložkách, správné uvozovky a pomlčky. Copywriter tak nemusí
 * v obsahu řešit nic než obsah.
 */
export function T({ children }: { children: string }) {
  return <>{fixTypography(children)}</>;
}

/* -------------------------------------------------------------- Button --- */

type ButtonVariant = 'primary' | 'outline' | 'quiet';
type ButtonSize = 'md' | 'lg';

const buttonBase =
  'inline-flex items-center justify-center gap-s2 font-medium transition-colors duration-[--d-fast] ease-[--e-out] disabled:opacity-45 disabled:pointer-events-none';

const buttonVariants: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-accent-ink hover:bg-accent-hover',
  outline: 'border border-rule-strong text-ink hover:border-accent hover:text-accent',
  quiet: 'text-ink hover:text-accent underline underline-offset-4 decoration-rule-strong',
};

const buttonSizes: Record<ButtonSize, string> = {
  md: 'px-s4 py-s2 text-small',
  lg: 'px-s5 py-s3 text-[0.95rem]',
};

type ButtonOwnProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  withArrow?: boolean;
  children: ReactNode;
  className?: string;
};

export function Button({
  variant = 'primary',
  size = 'md',
  withArrow,
  children,
  className,
  ...rest
}: ButtonOwnProps & ComponentPropsWithoutRef<'button'>) {
  return (
    <button
      className={cn(buttonBase, buttonVariants[variant], buttonSizes[size], className)}
      {...rest}
    >
      {children}
      {withArrow && <Icon name="sipka" className="size-4" />}
    </button>
  );
}

export function ButtonLink({
  href,
  variant = 'primary',
  size = 'md',
  withArrow,
  children,
  className,
  ...rest
}: ButtonOwnProps & { href: string } & Omit<ComponentPropsWithoutRef<typeof Link>, 'href'>) {
  const external = href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:');
  const classes = cn(
    buttonBase,
    buttonVariants[variant],
    buttonSizes[size],
    'group no-underline',
    className,
  );

  const inner = (
    <>
      {children}
      {withArrow && (
        <Icon
          name="sipka"
          className="size-4 transition-transform duration-[--d-base] ease-[--e-out] group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
        />
      )}
    </>
  );

  if (external) {
    return (
      <a href={href} className={classes} {...(rest as ComponentPropsWithoutRef<'a'>)}>
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {inner}
    </Link>
  );
}

/* ----------------------------------------------------------------- Tag --- */

export function Tag({
  children,
  tone = 'neutral',
  className,
}: {
  children: ReactNode;
  tone?: 'neutral' | 'accent' | 'support';
  className?: string;
}) {
  const tones = {
    neutral: 'border-rule text-muted',
    accent: 'border-accent/45 text-accent',
    support: 'border-support/45 text-support',
  } as const;

  return (
    <span
      className={cn(
        'label-meta inline-flex items-center rounded-[2px] border px-s2 py-[3px] leading-none',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/* -------------------------------------------------------------- Legend --- */

/**
 * Popisové pole — monospace štítek v levém sloupci mřížky.
 * Nese číslo sekce a její jednoslovné pojmenování, jako na archivní desce.
 */
export function Legend({
  n,
  label,
  className,
}: {
  n?: string;
  label: string;
  className?: string;
}) {
  return (
    <div className={cn('label-meta flex items-baseline gap-s2 lg:block', className)}>
      {n && <span className="text-accent">{n}</span>}
      <span className="lg:mt-s1 lg:block">{label}</span>
    </div>
  );
}

/* ------------------------------------------------------- SectionHeader --- */

export function SectionHeader({
  n,
  legend,
  title,
  lead,
  action,
  id,
  className,
}: {
  n?: string;
  legend: string;
  title: string;
  lead?: string;
  action?: ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <header className={cn('grid-sheet items-start', className)}>
      <Legend n={n} label={legend} className="col-legend lg:pt-s2" />
      <div className="col-main">
        <h2 id={id} className="heading-2 max-w-[22ch]">
          <T>{title}</T>
        </h2>
        {lead && (
          <p className="lead mt-s4 max-w-[52ch]">
            <T>{lead}</T>
          </p>
        )}
      </div>
      {action && <div className="col-aside lg:pt-s2 lg:text-right">{action}</div>}
    </header>
  );
}

/* ---------------------------------------------------------------- Rule --- */

export function Rule({ className }: { className?: string }) {
  return <hr className={cn('border-rule border-t', className)} />;
}

/* -------------------------------------------------------------- Figure --- */

/** Popisek pod obrázkem ve stylu archivní desky. */
export function PlateCaption({
  code,
  children,
  className,
}: {
  code?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <figcaption className={cn('plate-caption flex gap-s3', className)}>
      {code && <span className="text-accent shrink-0">{code}</span>}
      <span>{children}</span>
    </figcaption>
  );
}

/* ------------------------------------------------------------ DataList --- */

/** Tabulka faktů. Na mobilu se skládá, na desktopu je dvousloupcová. */
export function DataList({
  items,
  className,
}: {
  items: { label: string; value: string }[];
  className?: string;
}) {
  return (
    <dl className={cn('border-rule border-t', className)}>
      {items.map((item) => (
        <div
          key={item.label}
          className="border-rule grid gap-x-s4 gap-y-s1 border-b py-s3 sm:grid-cols-[13rem_1fr]"
        >
          <dt className="label-meta pt-[3px]">{item.label}</dt>
          <dd className="text-small text-ink">
            <T>{item.value}</T>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/* ----------------------------------------------------------- Prose box --- */

export function Note({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <aside
      className={cn('border-accent bg-accent-soft/45 border-l-2 px-s4 py-s4 sm:px-s5', className)}
    >
      <p className="label-meta text-accent">{title}</p>
      <div className="text-small text-ink mt-s2">{children}</div>
    </aside>
  );
}

/* ----------------------------------------------------------- Container --- */

export function Section({
  children,
  className,
  as: Component = 'section',
  ...rest
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
} & ComponentPropsWithoutRef<'section'>) {
  return (
    <Component className={cn('container-opuka py-s9 lg:py-s11', className)} {...rest}>
      {children}
    </Component>
  );
}
