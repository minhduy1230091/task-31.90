function FeatureItem({
  feature = {
    icon: '🚀',
    title: 'Lộ trình học rõ ràng',
    description: 'Kiến thức sắp xếp từ cơ bản đến nâng cao, dễ theo dõi từng bước.',
  },
}) {
  const { icon, title, description } = feature;

  return (
    <article
      style={{
        border: '1px solid #d1d5db',
        borderRadius: '8px',
        padding: '16px',
        backgroundColor: '#ffffff',
      }}
    >
      <div style={{ fontSize: '28px', marginBottom: '8px' }} aria-hidden="true">
        {icon}
      </div>
      <h3 style={{ margin: '0 0 6px' }}>{title}</h3>
      <p style={{ margin: 0, color: '#4b5563' }}>{description}</p>
    </article>
  );
}

export default FeatureItem;
