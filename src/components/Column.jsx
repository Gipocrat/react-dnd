import { useDrop } from 'react-dnd';

function Column({ title, className, children }) {
  const [, drop] = useDrop(() => ({
    accept: 'item',
    drop: () => ({ name: title }),
  }));

  return (
    <div ref={drop} className={className}>
      <>
        {title}
        {children}
      </>
    </div>
  );
}

export default Column;