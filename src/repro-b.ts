function run(operation: () => void) {
  operation();
}

function publish(_batch: number) {}

export function transaction(
  callback: (writer: { apply: (batch: number) => void }) => void,
) {
  callback({
    apply: (batch) => run(() => publish(batch)),
  });
}

export function transactionSplitCall(
  callback: (writer: { apply: (batch: number) => void }) => void,
) {
  callback({
    apply: (batch) => run(
      () => publish(batch)
    ),
  });
}

export function transactionBlockBody(
  callback: (writer: { apply: (batch: number) => void }) => void,
) {
  callback({
    apply: (batch) => {
      return run(() => publish(batch));
    },
  });
}
