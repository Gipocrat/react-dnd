import { useRef } from 'react';
import { useDrag, useDrop } from 'react-dnd';

function MovableItem({ name, index, setItems, moveCardHandler }) {
  const ref = useRef(null);

  const changeItemColumn = (currentItem, columnName) => {
    setItems((prevState) =>
      prevState.map((el) => ({
        ...el,
        column: el.name === currentItem.name ? columnName : el.column,
      }))
    );
  };

  const [, drop] = useDrop({
    accept: 'item',
    hover(item, monitor) {
      if (!ref.current) {
        return;
      }

      const dragIndex = item.index;
      const hoverIndex = index;

      if (dragIndex === hoverIndex) {
        return;
      }

      const hoverBoundingRect = ref.current.getBoundingClientRect();
      const hoverMiddleY =
        (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;
      const clientOffset = monitor.getClientOffset();
      const hoverClientY = clientOffset.y - hoverBoundingRect.top;

      if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) {
        return;
      }

      if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) {
        return;
      }

      moveCardHandler(dragIndex, hoverIndex);
      item.index = hoverIndex;
    },
  });

  const [{ isDragging }, drag] = useDrag(
    () => ({
      type: 'item',
      item: { name, index },
      end: (item, monitor) => {
        const dropResult = monitor.getDropResult();
        if (dropResult && dropResult.name === 'Column 1') {
          changeItemColumn(item, 'Column 1');
        } else if (dropResult) {
          changeItemColumn(item, 'Column 2');
        }
      },
      collect: (monitor) => ({
        isDragging: !!monitor.isDragging(),
      }),
    }),
    [name, index, setItems]
  );

  const opacity = isDragging ? 0.4 : 1;

  drag(drop(ref));

  return (
    <div ref={ref} style={{ opacity }} className="movable-item">
      {name}
    </div>
  );
}

export default MovableItem;