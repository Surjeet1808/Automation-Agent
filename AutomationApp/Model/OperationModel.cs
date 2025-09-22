

namespace operation.Model
{
    public class OperationModel
    {
        public string type { get; set; }
        public int priority { get; set; }
        public int[] intValues { get; set; }
        public string[] stringValues { get; set; }
        public string customeCode { get; set; }
    }
} 
