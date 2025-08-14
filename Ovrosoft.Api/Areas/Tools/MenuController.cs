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
            var menus = new List<Menu>();

            if (param.ParentId >= 0)
            {
                menus = await _entities.Menus
                   .Where(x => x.ParentId == param.ParentId)
                   .AsNoTracking()
                   .ToListAsync();
            }

            if (param.Url != null)
            {
                var parentId = await _entities.Menus
                    .Where(x => x.Url == param.Url)
                    .AsNoTracking()
                    .Select(x => x.MenuId)
                    .FirstOrDefaultAsync();

                menus = await _entities.Menus
                   .Where(x => x.ParentId == parentId)
                   .AsNoTracking()
                   .ToListAsync();
            }

            if (!menus.Any())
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
                Menus = menus
            });
        }
    }
}
