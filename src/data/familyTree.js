const familyTreeData = {
  groom: {
    name: 'Rahul Kumar Sharma',
    role: 'Groom',
    photo: 'https://images.unsplash.com/photo-1587271636175-90d58cdad458?auto=format&fit=crop&w=200&h=200&q=80',
    parents: {
      father: {
        name: 'Shri Rajesh Kumar Sharma',
        role: "Groom's Father",
        photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80',
        occupation: 'Retired IAS Officer',
      },
      mother: {
        name: 'Smt. Sunita Sharma',
        role: "Groom's Mother",
        photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&h=200&q=80',
        occupation: 'Homemaker & Social Worker',
      },
    },
    siblings: [
      {
        name: 'Priya Sharma',
        role: 'Sister',
        photo: 'https://images.unsplash.com/photo-1660455559502-8f71b47443c4?auto=format&fit=crop&w=200&h=200&q=80',
        relation: 'Elder Sister',
        spouse: 'Vivek Agarwal',
        children: ['Aryan', 'Riya'],
      },
      {
        name: 'Rohit Sharma',
        role: 'Brother',
        photo: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=200&h=200&q=80',
        relation: 'Younger Brother',
      },
    ],
    grandparents: {
      paternal: {
        grandfather: { name: 'Late Shri Mohan Lal Sharma', role: 'Paternal Grandfather' },
        grandmother: { name: 'Smt. Kamla Devi Sharma', role: 'Paternal Grandmother', photo: 'https://images.unsplash.com/photo-1499952127939-9bbf5af6c51c?auto=format&fit=crop&w=200&h=200&q=80' },
      },
      maternal: {
        grandfather: { name: 'Shri Ramesh Chandra Gupta', role: 'Maternal Grandfather', photo: 'https://images.unsplash.com/photo-1474978528675-4a50a4508dc3?auto=format&fit=crop&w=200&h=200&q=80' },
        grandmother: { name: 'Smt. Savitri Gupta', role: 'Maternal Grandmother', photo: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=200&h=200&q=80' },
      },
    },
  },
  bride: {
    name: 'Anjali Devi Singh',
    role: 'Bride',
    photo: 'https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?auto=format&fit=crop&w=200&h=200&q=80',
    parents: {
      father: {
        name: 'Shri Anil Kumar Singh',
        role: "Bride's Father",
        photo: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=200&h=200&q=80',
        occupation: 'Businessman & Philanthropist',
      },
      mother: {
        name: 'Smt. Rekha Singh',
        role: "Bride's Mother",
        photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&h=200&q=80',
        occupation: 'School Principal',
      },
    },
    siblings: [
      {
        name: 'Vikram Singh',
        role: 'Brother',
        photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80',
        relation: 'Elder Brother',
        spouse: 'Deepa Singh',
        children: ['Aditi'],
      },
      {
        name: 'Neha Singh',
        role: 'Sister',
        photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&h=200&q=80',
        relation: 'Younger Sister',
      },
    ],
    grandparents: {
      paternal: {
        grandfather: { name: 'Shri Jagannath Singh', role: 'Paternal Grandfather', photo: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&w=200&h=200&q=80' },
        grandmother: { name: 'Smt. Parvati Singh', role: 'Paternal Grandmother', photo: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=200&h=200&q=80' },
      },
      maternal: {
        grandfather: { name: 'Late Shri Balram Pandey', role: 'Maternal Grandfather' },
        grandmother: { name: 'Smt. Meera Pandey', role: 'Maternal Grandmother', photo: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=200&h=200&q=80' },
      },
    },
  },
};

export default familyTreeData;
