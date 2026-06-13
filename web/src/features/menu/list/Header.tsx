import { Box, createStyles, Text } from '@mantine/core';
import React from 'react';

const useStyles = createStyles((theme) => ({
  container: {
    textAlign: 'center',
    borderRadius: 0,
    backgroundColor: theme.colors.dark[7],
    borderBottom: `2px solid ${theme.colors.fivez[6]}`,
    height: 56,
    width: 384,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heading: {
    fontSize: 22,
    textTransform: 'uppercase',
    fontWeight: 700,
    letterSpacing: 1,
    color: theme.colors.dark[0],
  },
}));

const Header: React.FC<{ title: string }> = ({ title }) => {
  const { classes } = useStyles();

  return (
    <Box className={classes.container}>
      <Text className={classes.heading}>{title}</Text>
    </Box>
  );
};

export default React.memo(Header);
