using System;
using System.Runtime.InteropServices;
using System.Diagnostics;
using System.Windows.Forms;
using System.Drawing;
using operation.Model;
using operation.Controller;

namespace MyWindowsFormsApp
{
  public partial class Form1 : Form
  {
    Random random = new Random();
    private int FixedX = 0;
    private OperationModel[] operationModel = [
    //new OperationModel { type = "mouse_left_click", intValues = new int[] { 100, 200, 1000 }, priority = 1 },
    // new OperationModel { type = "mouse_right_click", intValues = new int[] { 300, 400, 1000 }, priority = 2 },
    // new OperationModel { type = "mouse_right_click", intValues = new int[] { 335 , 442 }, priority = 3 },
    // new OperationModel { type = "scroll_vertical", intValues = new int[] { 700, 800, 1000 }, priority = 4 },
   // new OperationModel { type = "scroll_horizontal", intValues = new int[] { 900, 1000, 1000 }, priority = 5 },
   // new OperationModel { type = "set_mouse_position", intValues = new int[] { 100, 200, 1000 }, priority = 1 },
    new OperationModel { type = "run_custom_code", customeCode = "Task.PerformClick(100, 200, Constants.MOUSEEVENTF_LEFTDOWN, Constants.MOUSEEVENTF_LEFTUP, 1000);", priority = 1 },
    ];

    private Execute execute = new Execute();

    public Form1()
    {
      InitializeComponent();
    }
    private void StopButton_Click(object sender, EventArgs e)
    {
      Application.Exit();
    }
    private async void StartButton_Click(object sender, EventArgs e)
    {
      // Start the operation
       await Task.Delay(random.Next(1000, 3000));
      foreach (var operation in operationModel)
      {
        // Execute the operation
        execute.ExecuteOperation(operation);
        // Wait for a random time between 1 and 3 seconds
        await Task.Delay(random.Next(1000, 3000));
      }
    }
    private void FloatingButtonForm_Load(object sender, EventArgs e)
    {
      // Position the form at the right mid-screen
      var screen = Screen.PrimaryScreen.WorkingArea;
      this.Location = new Point(screen.Width - this.Width, screen.Height / 2 - this.Height / 2);
    }
    private async void PouseButton_Click(object sender, EventArgs e)
    {
      Thread.Sleep(30000);
    }

  }
}