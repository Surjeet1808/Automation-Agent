using System.Runtime.InteropServices;
using operation.Model;
using operation.Common;

namespace operation.Tasks
{
    
    public class TaskTypes{
        [DllImport("user32.dll", SetLastError = true)]
        static extern uint SendInput(uint nInputs, INPUT[] pInputs, int cbSize);
        [DllImport("user32.dll", SetLastError = true)]
        static extern bool SetCursorPos(int X, int Y);
        [DllImport("user32.dll", SetLastError = true)]
        public static extern void keybd_event(byte bVk, byte bScan, uint dwFlags, int dwExtraInfo);
        public void PerformSetCursorPosition(int FixedX, int FixedY, int waitTime = 0){
            // Wait for the specified time (in milliseconds)
            Thread.Sleep(waitTime);
            SetCursorPos(FixedX, FixedY);
        }
        public void PerformClick(int FixedX, int FixedY, int MOUSEEVENTF_DOWN, int MOUSEEVENTF_UP, int waitTime = 0){
            // Wait for the specified time (in milliseconds)
            Thread.Sleep(waitTime);

            // Ensure Screen.PrimaryScreen is not null
            var primaryScreen = Screen.PrimaryScreen;
            if (primaryScreen == null)
            {
                throw new InvalidOperationException("Primary screen is not available.");
            }

            // Normalize coordinates to absolute values (0 to 65535)
            int normalizedX = (int)(FixedX * (65535.0 / primaryScreen.Bounds.Width));
            int normalizedY = (int)(FixedY * (65535.0 / primaryScreen.Bounds.Height));

            INPUT[] inputs = new INPUT[3];

            // Move mouse to the specified position
            inputs[0].type = 0; // INPUT_MOUSE
            inputs[0].mi.dx = normalizedX;
            inputs[0].mi.dy = normalizedY;
            inputs[0].mi.dwFlags = Constants.MOUSEEVENTF_ABSOLUTE | Constants.MOUSEEVENTF_MOVE;
            inputs[0].mi.mouseData = 0;
            inputs[0].mi.time = 0;
            inputs[0].mi.dwExtraInfo = IntPtr.Zero;

            // Mouse down
            inputs[1].type = 0; // INPUT_MOUSE
            inputs[1].mi.dx = normalizedX;
            inputs[1].mi.dy = normalizedY;
            inputs[1].mi.dwFlags = Constants.MOUSEEVENTF_ABSOLUTE | MOUSEEVENTF_DOWN;
            inputs[1].mi.mouseData = 0;
            inputs[1].mi.time = 0;
            inputs[1].mi.dwExtraInfo = IntPtr.Zero;

            // Mouse up
            inputs[2].type = 0; // INPUT_MOUSE
            inputs[2].mi.dx = normalizedX;
            inputs[2].mi.dy = normalizedY;
            inputs[2].mi.dwFlags = Constants.MOUSEEVENTF_ABSOLUTE | MOUSEEVENTF_UP;
            inputs[2].mi.mouseData = 0;
            inputs[2].mi.time = 0;
            inputs[2].mi.dwExtraInfo = IntPtr.Zero;

            // Send the input
            SendInput((uint)inputs.Length, inputs, Marshal.SizeOf(typeof(INPUT)));
        }
        public void PerformScroll(int FixedX, int FixedY, int ScrollValue, int MOUSEEVENTF_WHEEL, int waitTime = 0){
            // Wait for the specified time (in milliseconds)
            Thread.Sleep(waitTime);

            // Ensure Screen.PrimaryScreen is not null
            var primaryScreen = Screen.PrimaryScreen;
            if (primaryScreen == null)
            {
                throw new InvalidOperationException("Primary screen is not available.");
            }

            INPUT[] inputs = new INPUT[1];

            // Configure the input for mouse wheel scroll
            inputs[0].type = 0; // INPUT_MOUSE
            inputs[0].mi.dx = (int)(FixedX * (65535.0 / primaryScreen.Bounds.Width)); // Convert to absolute coordinates
            inputs[0].mi.dy = (int)(FixedY * (65535.0 / primaryScreen.Bounds.Height)); // Convert to absolute coordinates
            inputs[0].mi.dwFlags = MOUSEEVENTF_WHEEL;
            inputs[0].mi.mouseData = ScrollValue; // Scroll amount (positive for up, negative for down)
            inputs[0].mi.time = 0;
            inputs[0].mi.dwExtraInfo = IntPtr.Zero;

            // Send the input to perform the scroll
            SendInput((uint)inputs.Length, inputs, Marshal.SizeOf(typeof(INPUT)));
        }

        public void PerformKeyEvent(int val, int KEY_FLAG, int waitTime = 0){
            // Wait for the specified time (in milliseconds)
            Thread.Sleep(waitTime);
            keybd_event((byte)val, 0, (uint)KEY_FLAG, 0);
        }
        public void PerformTypeText(string text, int waitTime = 0){
            // Wait for the specified time (in milliseconds)
            Thread.Sleep(waitTime);
            SendKeys.SendWait(text);
        }
    }
}
