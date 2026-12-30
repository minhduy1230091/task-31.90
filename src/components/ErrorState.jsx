function ErrorState({ message = 'Đã xảy ra lỗi khi tải dữ liệu!' }) {
  return (
    <div
      role="alert"
      style={{
        padding: '20px',
        border: '1px solid #fca5a5',
        borderRadius: '8px',
        backgroundColor: '#fef2f2',
        color: '#b91c1c',
      }}
    >
      <p style={{ margin: 0, fontWeight: '500' }}>{message}</p>
    </div>
  );
}

export default ErrorState;
