import Part from './Part';

function Content({ parts, excs }) {
  return (
    <div>
      <Part part={parts[0]} exc={excs[0]} />
      <Part part={parts[1]} exc={excs[1]} />
      <Part part={parts[2]} exc={excs[2]} />
    </div>
  );
}

export default Content;
