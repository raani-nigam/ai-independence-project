export default function VizWrap({ labelLeft, labelRight, children, className = "" }) {
  return (
    <div className={`viz-wrap ${className}`.trim()}>
      {(labelLeft || labelRight) && (
        <div className="viz-label">
          <span>{labelLeft}</span>
          {labelRight && <span>{labelRight}</span>}
        </div>
      )}
      {children}
    </div>
  );
}
