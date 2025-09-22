using operation.Tasks;
using operation.Common;
using operation.CustomeLogic;

namespace operation.Controller
{
    public class Execute
    {
        public async Task ExecuteOperation(Model.OperationModel operation)
        {
            // Check if the operation is valid
            if (operation == null || string.IsNullOrEmpty(operation.type))
            {
                throw new ArgumentException("Invalid operation");
            }

            TaskTypes task = new TaskTypes();
            RuleEvaluator ruleEvaluator = new RuleEvaluator();

            // Execute the operation based on its type
            switch (operation.type.ToLower())
            {
                case "mouse_left_click":
                    task.PerformClick(operation.intValues[0], operation.intValues[1], Constants.MOUSEEVENTF_LEFTDOWN, Constants.MOUSEEVENTF_LEFTUP, operation.intValues[operation.intValues.Length - 1]);
                    break;
                case "mouse_right_click":
                    task.PerformClick(operation.intValues[0], operation.intValues[1], Constants.MOUSEEVENTF_RIGHTDOWN, Constants.MOUSEEVENTF_RIGHTUP, operation.intValues[operation.intValues.Length - 1]);
                    break;
                case "set_mouse_position":
                    task.PerformSetCursorPosition(operation.intValues[0], operation.intValues[1], operation.intValues[operation.intValues.Length - 1]);
                    break;
                case "scroll_vertical":
                    task.PerformScroll(operation.intValues[0], operation.intValues[1], operation.intValues[2], Constants.MOUSEEVENTF_VWHEEL, operation.intValues[operation.intValues.Length - 1]);
                    break;
                case "scroll_horizontal":
                    task.PerformScroll(operation.intValues[0], operation.intValues[1], operation.intValues[2], Constants.MOUSEEVENTF_HWHEEL, operation.intValues[operation.intValues.Length - 1]);
                    break;
                case "key_press":
                    task.PerformKeyEvent(operation.intValues[0], Constants.KEYEVENTF_KEYDOWN, operation.intValues[operation.intValues.Length - 1]);
                    break;
                case "key_release":
                    task.PerformKeyEvent(operation.intValues[0], Constants.KEYEVENTF_KEYUP, operation.intValues[operation.intValues.Length - 1]);
                    break;
                case "type_text":
                    task.PerformTypeText(operation.stringValues[0], operation.intValues[operation.intValues.Length - 1]);
                    break;
                case "wait":
                    await Task.Delay(operation.intValues[0]);
                    break;
                case "object":
                    await Task.Delay(operation.intValues[0]);
                    break;
                case "run_custom_code":
                    try
                    {
                        // Create a ScriptGlobals object and initialize it
                        var globals = new RuleEvaluator.ScriptGlobals();

                        // Evaluate the rule using the RuleEvaluator class
                        var result = await ruleEvaluator.EvaluateRuleAsync(operation.customeCode, globals);
                    }
                    catch (NotSupportedException ex)
                    {
                        // Show a message box for the error
                        MessageBox.Show(ex.Message, "Error", MessageBoxButtons.OK, MessageBoxIcon.Error);
                    }
                    break;
                default:
                    throw new NotSupportedException($"Operation type '{operation.type}' is not supported.");
            }
        }
    }
}