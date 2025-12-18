interface Props {
  active: string;
  setActive: (tab: string) => void;
}

const Tabs = ({ active, setActive }: Props) => {
  const tabs = ['Tamales', 'Bebidas', 'Combos'];

  return (
    <div style={{ marginBottom: 16 }}>
      {tabs.map(tab => (
        <button
          key={tab}
          onClick={() => setActive(tab)}
          style={{
            marginRight: 8,
            fontWeight: active === tab ? 'bold' : 'normal'
          }}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default Tabs;
