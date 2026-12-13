const parsedPort = Number(process.env.PORT);

const port =
  Number.isInteger(parsedPort) && parsedPort > 0
    ? parsedPort
    : 3000;

export { port };
