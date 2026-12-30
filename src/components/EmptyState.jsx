function EmptyState({
  title = 'Không có khóa học',
  description = 'Hiện tại chưa có khóa học nào. Vui lòng quay lại sau.',
  actionLabel = 'Tải lại',
  onAction,
}) {
  return (
    <div
      style={{
        padding: '24px',
        textAlign: 'center',
        border: '1px dashed #cbd5e1',
        borderRadius: '8px',
        backgroundColor: '#f8fafc',
      }}
    >
      <h3>{title}</h3>
      <p>{description}</p>
      {actionLabel && (
        <button
          type="button"
          onClick={onAction}
          style={{
            marginTop: '8px',
            padding: '8px 16px',
            borderRadius: '6px',
            border: '1px solid #2563eb',
            backgroundColor: '#2563eb',
            color: '#ffffff',
            cursor: 'pointer',
          }}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export default EmptyState;
