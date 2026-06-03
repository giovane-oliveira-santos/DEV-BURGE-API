import * as Yup from 'yup';

const schema = Yup.object({
  admin: Yup.boolean(),
});

async function run() {
  try {
    schema.validateSync({ admin: "true" }, { abortEarly: false, strict: true });
    console.log('Passed!');
  } catch (err) {
    console.log('Failed:', err.errors);
  }
}

run();
