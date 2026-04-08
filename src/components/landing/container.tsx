type ContainerProps = {
  children: React.ReactNode;
  className?: string;
  id?: string;
};

export const Container = ({ children, className = "", id }: ContainerProps) => {
  return (
    <div
      id={id}
      className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}
    >
      {children}
    </div>
  );
};
