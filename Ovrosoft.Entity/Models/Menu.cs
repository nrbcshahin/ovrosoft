using System.ComponentModel.DataAnnotations;

namespace Ovrosoft.Entity.Models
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

        public virtual Menu Parent { get; set; } 
        public virtual ICollection<Menu> Menus { get; set; } = new List<Menu>();

    }
}
