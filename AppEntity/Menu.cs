using System.ComponentModel.DataAnnotations;

namespace AppEntity
{
    public class Menu
    {
        [Key]
        public int MenuId { get; set; }
        public int ParentId { get; set; }
        public string Name { get; set; }
        public string Icon { get; set; }
        public string Url { get; set; }
        public bool IsActive { get; set; }
        public int SerialNo { get; set; }
    }
}
