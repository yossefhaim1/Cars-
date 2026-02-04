export default function Pagination({ page, limit, currentCount, onNext, onPrev }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <button onClick={onNext} disabled={currentCount < limit}>
        Next
      </button>

      <span style={{ margin: "0 10px" }}>Page: {page}</span>

      <button onClick={onPrev} disabled={page === 1}>
        Previous
      </button>
    </div>
  );
}
