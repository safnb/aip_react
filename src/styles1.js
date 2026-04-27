// const styles = {
//   container: {
//     display: 'flex',
//     gap: '20px',
//     padding: '50px',
//     backgroundColor: 'lightblue'
//   },
//   btnPrimary: {
//     padding: '10px 20px',
//     fontSize: '18px',
//     cursor: 'pointer',
//     backgroundColor: 'blue',
//     color: 'white',
//     border: 'none',
//     borderRadius: '5px'
//   },
//   btnSecondary: {
//     padding: '10px 20px',
//     fontSize: '18px',
//     cursor: 'pointer',
//     backgroundColor: 'gray',
//     color: 'white',
//     border: 'none',
//     borderRadius: '5px'
//   }
// };

// export default styles;



// Переменные для стилей
const colors = {
  primary: '#007bff',
  secondary: '#6c757d',
  background: '#f0f0f0',
  white: '#ffffff'
};

const spacing = {
  container: '50px',
  button: '10px 20px',
  gap: '20px'
};

const sizes = {
  fontSize: '16px',
  borderRadius: '5px'
};

const styles = {
  container: {
    display: 'flex',
    gap: spacing.gap,
    padding: spacing.container,
    backgroundColor: colors.background,
    borderRadius: sizes.borderRadius
  },
  btnPrimary: {
    padding: spacing.button,
    fontSize: sizes.fontSize,
    cursor: 'pointer',
    backgroundColor: colors.primary,
    color: colors.white,
    border: 'none',
    borderRadius: sizes.borderRadius
  },
  btnSecondary: {
    padding: spacing.button,
    fontSize: sizes.fontSize,
    cursor: 'pointer',
    backgroundColor: colors.secondary,
    color: colors.white,
    border: 'none',
    borderRadius: sizes.borderRadius
  }
};

export default styles;