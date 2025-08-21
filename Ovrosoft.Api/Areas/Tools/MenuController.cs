using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Ovrosoft.Entity.Database;
using Ovrosoft.Entity.Models;
using Ovrosoft.Helper.Models;

namespace Ovrosoft.Api.Areas.Tools
{
    [ApiController]
    [Route("web/menu")]
    public class MenuController : ControllerBase
    {
        private readonly DbEntities _entities;

        public MenuController(DbEntities entities)
        {
            _entities = entities;
        }

        [HttpPost]
        [Route("menu-list")]
        public async Task<IActionResult> MenuList([FromBody] MenuParam param)
        {
            var allMenus = await _entities.Menus
                .Where(x=>x.IsActive)
                .OrderBy(m => m.SerialNo)
                .AsNoTracking()
                .ToListAsync();

            var nestedMenus = allMenus
                .Where(m => m.ParentId == 0) 
                .Select(m => new Menu
                {
                    MenuId = m.MenuId,
                    ParentId = m.ParentId,
                    Name = m.Name,
                    Icon = m.Icon,
                    Url = m.Url,
                    IsActive = m.IsActive,
                    SerialNo = m.SerialNo,
                    Menus = GetChildren(m.MenuId, allMenus)
                })
                .ToList();

            if (!nestedMenus.Any())
            {
                return Ok(new
                {
                    Success = false,
                    Message = "There are no menu found"
                });
            }

            return Ok(new
            {
                Success = true,
                Menus = nestedMenus
            });
        }

        List<Menu> GetChildren(int parentId, List<Menu> menus)
        {
            return menus
                .Where(m => m.ParentId == parentId)
                .Select(m => new Menu
                {
                    MenuId = m.MenuId,
                    ParentId = m.ParentId,
                    Name = m.Name,
                    Icon = m.Icon,
                    Url = m.Url,
                    IsActive = m.IsActive,
                    SerialNo = m.SerialNo,
                    Menus = GetChildren(m.MenuId, menus)
                })
                .ToList();
        }
    }
}
