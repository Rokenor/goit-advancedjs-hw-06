function getPromise (): Promise<(string | number)[]> {
  return new Promise<(string | number)[]>((resolve) => {
    resolve(['Text', 50]);
  });
}

getPromise()
.then((data: (string | number)[]) => {
  console.log(data);
});

export {};