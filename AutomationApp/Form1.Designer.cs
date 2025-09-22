namespace MyWindowsFormsApp
{
    public partial class Form1 : Form
    {
        private System.ComponentModel.IContainer components = null;
        private System.Windows.Forms.Button startButton;
        private System.Windows.Forms.Button pouseButton;
        private System.Windows.Forms.TextBox textBox0;
        private System.Windows.Forms.TextBox textBox1;  // Declare the TextBox control
        private System.Windows.Forms.TextBox textBox2;
        private System.Windows.Forms.TextBox textBox3;
        private System.Windows.Forms.TextBox textBox4;
        private System.Windows.Forms.TextBox textBox5;
        private System.Windows.Forms.TextBox textBox6;

        private System.Windows.Forms.Label label1;
        private System.Windows.Forms.Label label2;
        private System.Windows.Forms.Label label3;
        private System.Windows.Forms.Label label4;
        private System.Windows.Forms.Label label5;
        private System.Windows.Forms.Label label6;


        /// <summary>
        ///  Clean up any resources being used.
        /// </summary>
        /// <param name="disposing">true if managed resources should be disposed; otherwise, false.</param>
        protected override void Dispose(bool disposing)
        {
            if (disposing && (components != null))
            {
                components.Dispose();
            }
            base.Dispose(disposing);
        }

        #region Windows Form Designer generated code

        /// <summary>
        ///  Required method for Designer support - do not modify
        ///  the contents of this method with the code editor.
        /// </summary>
        private void InitializeComponent()
        {   
            
            this.startButton = new System.Windows.Forms.Button();
            this.pouseButton = new System.Windows.Forms.Button();

            // Initialize the TextBox control
            this.textBox0 = new System.Windows.Forms.TextBox();
            this.textBox1 = new System.Windows.Forms.TextBox();
            this.textBox2 = new System.Windows.Forms.TextBox();
            this.textBox3 = new System.Windows.Forms.TextBox();
            this.textBox4 = new System.Windows.Forms.TextBox();
            this.textBox5 = new System.Windows.Forms.TextBox();
            this.textBox6 = new System.Windows.Forms.TextBox();

             // Labels for each input field
            this.label1 = new System.Windows.Forms.Label();
            this.label2 = new System.Windows.Forms.Label();
            this.label3 = new System.Windows.Forms.Label();
            this.label4 = new System.Windows.Forms.Label();
            this.label5 = new System.Windows.Forms.Label();
            this.label6 = new System.Windows.Forms.Label();
            this.SuspendLayout();

            // start button
            this.startButton.Name = "startButton";
            this.startButton.Location = new System.Drawing.Point(0, 0); // Initial position; this will be centered
            this.startButton.Size = new System.Drawing.Size(80, 40);
            this.startButton.TabIndex = 0;
            this.startButton.Text = "Start";
            this.startButton.UseVisualStyleBackColor = true;
            this.startButton.Click += new System.EventHandler(this.StartButton_Click);

            this.pouseButton.Name = "pouseButton";
            this.pouseButton.Location = new System.Drawing.Point(80, 0); // Initial position; this will be centered
            this.pouseButton.Size = new System.Drawing.Size(80, 40);
            this.pouseButton.TabIndex = 0;
            this.pouseButton.Text = "Pouse";
            this.pouseButton.UseVisualStyleBackColor = true;
            this.pouseButton.Click += new System.EventHandler(this.PouseButton_Click);
            

            this.label1.Text = "setup";
            this.label1.Location = new System.Drawing.Point(0, 40);

            // textBox1 (Add TextBox to form)
            this.textBox1.Location = new System.Drawing.Point(50, 40); // Set the position below the start button
            this.textBox1.Size = new System.Drawing.Size(160, 20); // Set a suitable size for the TextBox
            this.textBox1.TabIndex = 1; // Set the TabIndex for proper focus traversal
            this.textBox1.Name = "textBox1";

            this.label2.Text = "rounds";
            this.label2.Location = new System.Drawing.Point(0, 60);

            this.textBox2.Location = new System.Drawing.Point(50, 60); // Set the position below the start button
            this.textBox2.Size = new System.Drawing.Size(160, 20); // Set a suitable size for the TextBox
            this.textBox2.TabIndex = 1; // Set the TabIndex for proper focus traversal
            this.textBox2.Name = "textBox2";

            this.label3.Text = "dsk-sech";
            this.label3.Location = new System.Drawing.Point(0, 80);

            this.textBox3.Location = new System.Drawing.Point(50, 80); // Set the position below the start button
            this.textBox3.Size = new System.Drawing.Size(160, 20); // Set a suitable size for the TextBox
            this.textBox3.TabIndex = 1; // Set the TabIndex for proper focus traversal
            this.textBox3.Name = "textBox3";

            this.label4.Text = "phn-srch";
            this.label4.Location = new System.Drawing.Point(0, 100);

            this.textBox4.Location = new System.Drawing.Point(50, 100); // Set the position below the start button
            this.textBox4.Size = new System.Drawing.Size(160, 20); // Set a suitable size for the TextBox
            this.textBox4.TabIndex = 1; // Set the TabIndex for proper focus traversal
            this.textBox4.Name = "textBox4";

            this.label5.Text = "window";
            this.label5.Location = new System.Drawing.Point(0, 120);

            this.textBox5.Location = new System.Drawing.Point(50, 120); // Set the position below the start button
            this.textBox5.Size = new System.Drawing.Size(160, 30); // Set a suitable size for the TextBox
            this.textBox5.TabIndex = 1; // Set the TabIndex for proper focus traversal
            this.textBox5.Name = "textBox5";

            this.label6.Text = "start";
            this.label6.Location = new System.Drawing.Point(0, 140);

            this.textBox6.Location = new System.Drawing.Point(50, 140); // Set the position below the start button
            this.textBox6.Size = new System.Drawing.Size(160, 30); // Set a suitable size for the TextBox
            this.textBox6.TabIndex = 1; // Set the TabIndex for proper focus traversal
            this.textBox6.Name = "textBox5";

            this.textBox0.Location = new System.Drawing.Point(0, 160); // Set the position below the start button
            this.textBox0.Size = new System.Drawing.Size(160, 30); // Set a suitable size for the TextBox
            this.textBox0.TabIndex = 1; // Set the TabIndex for proper focus traversal
            this.textBox0.Name = "textBox0";

            // FloatingButtonForm
            this.AutoScaleDimensions = new System.Drawing.SizeF(7F, 16F);
            this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
            this.ClientSize = new System.Drawing.Size(160, 172); // Adjusted size to fit both button and textbox
            
            this.Controls.Add(this.startButton);
            this.Controls.Add(this.pouseButton);

            this.Controls.Add(this.textBox0);
            this.Controls.Add(this.textBox1);  // Add TextBox1 to form
            this.Controls.Add(this.textBox2);  // Add textBox2 to form
            this.Controls.Add(this.textBox3);  // Add textBox3 to form
            this.Controls.Add(this.textBox4);  // Add textBox4 to form
            this.Controls.Add(this.textBox5);  // Add textBox5 to form
            this.Controls.Add(this.textBox6);  // Add textBox5 to form

             // Add labels to the form
            this.Controls.Add(this.label1);
            this.Controls.Add(this.label2);
            this.Controls.Add(this.label3);
            this.Controls.Add(this.label4);
            this.Controls.Add(this.label5);
            this.Controls.Add(this.label6);

            this.FormBorderStyle = System.Windows.Forms.FormBorderStyle.None; // No border, title, or control box
            this.Name = "FloatingButtonForm";
            this.StartPosition = System.Windows.Forms.FormStartPosition.Manual;
            this.TopMost = true; // Ensure it's always on top
            this.Load += new System.EventHandler(this.FloatingButtonForm_Load);
            this.ResumeLayout(false);
            this.PerformLayout();
            
            // Form1
            this.AutoScaleDimensions = new System.Drawing.SizeF(7F, 16F);
            this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
            this.ClientSize = new System.Drawing.Size(160, 172); // Adjusted size to fit both button and textbox
            this.Name = "Form1";
            this.Text = "Form1";
            this.Load += new System.EventHandler(this.Form1_Load);
            this.ResumeLayout(false);
        }

        #endregion

        private void Form1_Load(object sender, EventArgs e)
        {
            // Any additional logic for form load
        }
    }
}
