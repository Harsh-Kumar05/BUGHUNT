const { spawn } = require('child_process');

exports.debugCode = (req, res) => {
  const python = spawn('python', ['./ai/bughunt_engine.py']);

  python.stdin.write(req.body.code);
  python.stdin.end();

  let result = '';
  python.stdout.on('data', (data) => {
    result += data.toString();
  });

  python.on('close', () => {
    res.json({ result });
  });
};
