const myPromise = new Promise<number>((resolve, reject) => {
  setTimeout(() => {
    //! Yo quiero mi dinero
    resolve(10)
    // reject('Mi amigo se perdio')
  }, 2000);
})

myPromise.then(
  myMoneyIsBack => {
    console.log(`Tengo mi dinero, que es un total de: ${myMoneyIsBack}`);
  }).catch(reason => {
    console.warn(reason)
  }).finally(() => {
    console.log('A seguir con mi vida');
  });
