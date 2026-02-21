import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
  const explainCmd = vscode.commands.registerCommand('skillforge.explain', () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      vscode.window.showInformationMessage('Select code to explain.');
      return;
    }
    const text = editor.document.getText(editor.selection);
    vscode.window.showInformationMessage(
      text ? `Explain: ${text.slice(0, 50)}...` : 'Select code first.'
    );
  });

  const quizCmd = vscode.commands.registerCommand('skillforge.quiz', () => {
    vscode.window.showInformationMessage('Quiz coming soon. Connect to SkillForge API.');
  });

  context.subscriptions.push(explainCmd, quizCmd);
}

export function deactivate() {}
